import express from 'express';
import Razorpay from 'razorpay';
import crypto from 'crypto';
import Payment from '../models/Payment.js';
import Order from '../models/Order.js';
import { authenticate, authorize } from '../middleware/authMiddleware.js';

const router = express.Router();

// Initialize Razorpay (guarded to prevent crashes if keys are missing)
let razorpay;

if (process.env.RAZORPAY_KEY_ID && process.env.RAZORPAY_KEY_SECRET) {
    try {
        razorpay = new Razorpay({
            key_id: process.env.RAZORPAY_KEY_ID,
            key_secret: process.env.RAZORPAY_KEY_SECRET
        });
        console.log('✅ Razorpay initialized successfully');
    } catch (error) {
        console.warn('⚠️  Razorpay initialization failed:', error.message);
    }
} else {
    console.warn('⚠️  Razorpay keys not configured. Payment features will be limited.');
}

// Create Razorpay order
router.post('/create-order', authenticate, async (req, res) => {
    try {
        if (!razorpay) {
            return res.status(503).json({
                success: false,
                message: 'Payment service not configured. Please contact administrator.'
            });
        }

        const { amount, orderId } = req.body;

        const options = {
            amount: amount * 100, // Convert to paise
            currency: 'INR',
            receipt: orderId,
            payment_capture: 1,
            notes: {
                orderId: orderId
            }
        };

        const razorpayOrder = await razorpay.orders.create(options);

        // Update payment record with Razorpay order ID
        await Payment.findOneAndUpdate(
            { orderNumber: orderId },
            { razorpayOrderId: razorpayOrder.id }
        );

        res.json({
            success: true,
            razorpayOrder,
            key: process.env.RAZORPAY_KEY_ID
        });
    } catch (error) {
        console.error('Create Razorpay order error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to create payment order',
            error: error.message
        });
    }
});

// Verify Razorpay payment
router.post('/verify', authenticate, async (req, res) => {
    try {
        const {
            razorpay_order_id,
            razorpay_payment_id,
            razorpay_signature,
            orderNumber
        } = req.body;

        // Verify signature
        const sign = razorpay_order_id + '|' + razorpay_payment_id;
        const expectedSign = crypto
            .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
            .update(sign.toString())
            .digest('hex');

        if (razorpay_signature !== expectedSign) {
            // Payment verification failed
            await Payment.findOneAndUpdate(
                { orderNumber },
                {
                    status: 'failed',
                    failureReason: 'Signature verification failed'
                }
            );

            await Order.findOneAndUpdate(
                { orderNumber },
                { paymentStatus: 'failed' }
            );

            return res.status(400).json({
                success: false,
                message: 'Payment verification failed'
            });
        }

        // Payment successful
        const payment = await Payment.findOneAndUpdate(
            { orderNumber },
            {
                razorpayPaymentId: razorpay_payment_id,
                razorpaySignature: razorpay_signature,
                transactionId: razorpay_payment_id,
                status: 'success'
            },
            { new: true }
        );

        await Order.findOneAndUpdate(
            { orderNumber },
            {
                paymentStatus: 'success',
                orderStatus: 'confirmed'
            }
        );

        res.json({
            success: true,
            message: 'Payment verified successfully',
            payment
        });
    } catch (error) {
        console.error('Verify payment error:', error);
        res.status(500).json({
            success: false,
            message: 'Payment verification error',
            error: error.message
        });
    }
});

// Get payment by order
router.get('/order/:orderNumber', authenticate, async (req, res) => {
    try {
        const payment = await Payment.findOne({ orderNumber: req.params.orderNumber })
            .populate('order')
            .populate('customer', 'name email');

        if (!payment) {
            return res.status(404).json({
                success: false,
                message: 'Payment not found'
            });
        }

        // Check authorization
        const isCustomer = payment.customer._id.toString() === req.user._id.toString();
        const isAdmin = req.user.role === 'admin';

        if (!isCustomer && !isAdmin) {
            return res.status(403).json({
                success: false,
                message: 'Not authorized'
            });
        }

        res.json({
            success: true,
            payment
        });
    } catch (error) {
        console.error('Get payment error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error'
        });
    }
});

// Get all payments (Admin only)
router.get('/admin/all', authenticate, authorize('admin'), async (req, res) => {
    try {
        const { paymentMode, status, page = 1, limit = 20 } = req.query;

        const query = {};
        if (paymentMode) query.paymentMode = paymentMode;
        if (status) query.status = status;

        const skip = (Number(page) - 1) * Number(limit);

        const payments = await Payment.find(query)
            .populate('customer', 'name email')
            .populate('order', 'orderNumber totalAmount')
            .sort('-createdAt')
            .skip(skip)
            .limit(Number(limit));

        const total = await Payment.countDocuments(query);

        res.json({
            success: true,
            payments,
            pagination: {
                total,
                page: Number(page),
                pages: Math.ceil(total / Number(limit))
            }
        });
    } catch (error) {
        console.error('Get all payments error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error'
        });
    }
});

// Export payment records (Admin only)
router.get('/admin/export', authenticate, authorize('admin'), async (req, res) => {
    try {
        const { startDate, endDate, paymentMode } = req.query;

        const query = {};

        if (startDate || endDate) {
            query.createdAt = {};
            if (startDate) query.createdAt.$gte = new Date(startDate);
            if (endDate) query.createdAt.$lte = new Date(endDate);
        }

        if (paymentMode) query.paymentMode = paymentMode;

        const payments = await Payment.find(query)
            .populate('customer', 'name email phone')
            .populate('order', 'orderNumber shippingAddress')
            .sort('-createdAt');

        // Format for CSV export
        const csvData = payments.map(payment => ({
            'Order Number': payment.orderNumber,
            'Customer Name': payment.customer.name,
            'Customer Email': payment.customer.email,
            'Amount': payment.amount,
            'Payment Mode': payment.paymentMode.toUpperCase(),
            'Transaction ID': payment.transactionId || 'N/A',
            'Status': payment.status.toUpperCase(),
            'Date': new Date(payment.createdAt).toLocaleDateString('en-IN')
        }));

        res.json({
            success: true,
            payments: csvData,
            summary: {
                total: payments.length,
                totalAmount: payments.reduce((sum, p) => sum + p.amount, 0),
                upiCount: payments.filter(p => p.paymentMode === 'upi').length,
                cashCount: payments.filter(p => p.paymentMode === 'cash').length
            }
        });
    } catch (error) {
        console.error('Export payments error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error'
        });
    }
});

// Update cash payment status (Admin/Seller)
router.put('/:paymentId/status', authenticate, authorize('admin', 'seller'), async (req, res) => {
    try {
        const { status } = req.body;

        const payment = await Payment.findById(req.params.paymentId);

        if (!payment) {
            return res.status(404).json({
                success: false,
                message: 'Payment not found'
            });
        }

        if (payment.paymentMode !== 'cash') {
            return res.status(400).json({
                success: false,
                message: 'Can only update cash payment status manually'
            });
        }

        payment.status = status;
        await payment.save();

        // Update order payment status
        await Order.findByIdAndUpdate(payment.order, {
            paymentStatus: status
        });

        res.json({
            success: true,
            message: 'Payment status updated',
            payment
        });
    } catch (error) {
        console.error('Update payment status error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error'
        });
    }
});

export default router;
