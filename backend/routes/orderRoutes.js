import express from 'express';
import mongoose from 'mongoose';
import Order from '../models/Order.js';
import Product from '../models/Product.js';
import Cart from '../models/Cart.js';
import Payment from '../models/Payment.js';
import { authenticate, authorize } from '../middleware/authMiddleware.js';
import { sendOrderConfirmationEmail } from '../utils/emailService.js';

const router = express.Router();

// Create order
router.post('/', authenticate, async (req, res) => {
    const session = await mongoose.startSession();
    session.startTransaction();

    try {
        const {
            items,
            shippingAddress,
            deliveryMethod,
            openBoxDelivery,
            paymentMethod,
            notes
        } = req.body;

        // Validate items and check stock
        const orderItems = [];
        let subtotal = 0;

        for (const item of items) {
            const product = await Product.findById(item.productId).session(session);

            if (!product || !product.isActive) {
                await session.abortTransaction();
                return res.status(404).json({
                    success: false,
                    message: `Product ${item.productId} not found or inactive`
                });
            }

            if (product.stock < item.quantity) {
                await session.abortTransaction();
                return res.status(400).json({
                    success: false,
                    message: `Insufficient stock for ${product.name}. Only ${product.stock} available.`
                });
            }

            // Deduct stock
            product.stock -= item.quantity;
            await product.save({ session });

            const itemPrice = product.price * item.quantity;
            const discount = item.discount || 0;
            const finalPrice = itemPrice - discount;

            orderItems.push({
                product: product._id,
                seller: product.seller,
                name: product.name,
                image: product.mainImage,
                price: product.price,
                quantity: item.quantity,
                discount,
                finalPrice
            });

            subtotal += finalPrice;
        }

        // Calculate delivery charges
        const deliveryCharges = deliveryMethod === 'seller-managed' ? 50 : 0;
        const totalAmount = subtotal + deliveryCharges;

        // Create order
        const order = new Order({
            customer: req.user._id,
            items: orderItems,
            shippingAddress,
            deliveryMethod,
            openBoxDelivery: deliveryMethod === 'seller-managed' ? openBoxDelivery : false,
            deliveryCharges,
            subtotal,
            totalDiscount: items.reduce((sum, item) => sum + (item.discount || 0), 0),
            totalAmount,
            paymentMethod,
            notes,
            statusHistory: [{
                status: 'pending',
                timestamp: new Date(),
                note: 'Order placed'
            }]
        });

        await order.save({ session });

        // Create payment record
        const payment = new Payment({
            order: order._id,
            orderNumber: order.orderNumber,
            customer: req.user._id,
            amount: totalAmount,
            paymentMode: paymentMethod,
            status: paymentMethod === 'cash' ? 'pending' : 'pending'
        });

        await payment.save({ session });

        // Clear cart
        await Cart.findOneAndUpdate(
            { user: req.user._id },
            { items: [] },
            { session }
        );

        await session.commitTransaction();

        // Send confirmation email (async, don't wait)
        sendOrderConfirmationEmail(order, req.user.email).catch(err =>
            console.error('Email send error:', err)
        );

        // Populate order for response
        await order.populate([
            { path: 'items.product', select: 'name mainImage' },
            { path: 'items.seller', select: 'name shopName' }
        ]);

        res.status(201).json({
            success: true,
            message: 'Order placed successfully',
            order,
            payment
        });
    } catch (error) {
        await session.abortTransaction();
        console.error('Create order error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error while creating order',
            error: error.message
        });
    } finally {
        session.endSession();
    }
});

// Get customer orders
router.get('/customer', authenticate, authorize('customer'), async (req, res) => {
    try {
        const orders = await Order.find({ customer: req.user._id })
            .populate('items.product', 'name mainImage')
            .populate('items.seller', 'name shopName phone')
            .sort('-createdAt');

        res.json({
            success: true,
            orders
        });
    } catch (error) {
        console.error('Get customer orders error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error'
        });
    }
});

// Get seller orders
router.get('/seller', authenticate, authorize('seller'), async (req, res) => {
    try {
        const orders = await Order.find({ 'items.seller': req.user._id })
            .populate('customer', 'name email phone')
            .populate('items.product', 'name mainImage')
            .sort('-createdAt');

        // Filter items to show only seller's products
        const filteredOrders = orders.map(order => {
            const sellerItems = order.items.filter(
                item => item.seller.toString() === req.user._id.toString()
            );

            return {
                ...order.toObject(),
                items: sellerItems
            };
        });

        res.json({
            success: true,
            orders: filteredOrders
        });
    } catch (error) {
        console.error('Get seller orders error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error'
        });
    }
});

// Get all orders (Admin only)
router.get('/admin/all', authenticate, authorize('admin'), async (req, res) => {
    try {
        const { status, page = 1, limit = 20 } = req.query;

        const query = {};
        if (status) query.orderStatus = status;

        const skip = (Number(page) - 1) * Number(limit);

        const orders = await Order.find(query)
            .populate('customer', 'name email phone')
            .populate('items.product', 'name mainImage')
            .populate('items.seller', 'name shopName')
            .sort('-createdAt')
            .skip(skip)
            .limit(Number(limit));

        const total = await Order.countDocuments(query);

        res.json({
            success: true,
            orders,
            pagination: {
                total,
                page: Number(page),
                pages: Math.ceil(total / Number(limit))
            }
        });
    } catch (error) {
        console.error('Get all orders error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error'
        });
    }
});

// Get single order
router.get('/:id', authenticate, async (req, res) => {
    try {
        const order = await Order.findById(req.params.id)
            .populate('customer', 'name email phone')
            .populate('items.product', 'name mainImage returnPolicy')
            .populate('items.seller', 'name shopName phone email');

        if (!order) {
            return res.status(404).json({
                success: false,
                message: 'Order not found'
            });
        }

        // Check authorization
        const isCustomer = order.customer._id.toString() === req.user._id.toString();
        const isSeller = order.items.some(item => item.seller._id.toString() === req.user._id.toString());
        const isAdmin = req.user.role === 'admin';

        if (!isCustomer && !isSeller && !isAdmin) {
            return res.status(403).json({
                success: false,
                message: 'Not authorized to view this order'
            });
        }

        res.json({
            success: true,
            order
        });
    } catch (error) {
        console.error('Get order error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error'
        });
    }
});

// Update order item status (Seller)
router.put('/:orderId/item/:productId/status', authenticate, authorize('seller'), async (req, res) => {
    try {
        const { status } = req.body;
        const order = await Order.findById(req.params.orderId);

        if (!order) {
            return res.status(404).json({
                success: false,
                message: 'Order not found'
            });
        }

        const itemIndex = order.items.findIndex(
            item => item.product.toString() === req.params.productId &&
                item.seller.toString() === req.user._id.toString()
        );

        if (itemIndex === -1) {
            return res.status(404).json({
                success: false,
                message: 'Item not found or not authorized'
            });
        }

        order.items[itemIndex].status = status;
        order.statusHistory.push({
            status,
            timestamp: new Date(),
            note: `Item ${order.items[itemIndex].name} status updated to ${status}`
        });

        await order.save();

        res.json({
            success: true,
            message: 'Order item status updated',
            order
        });
    } catch (error) {
        console.error('Update order status error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error'
        });
    }
});

// Request exchange
router.post('/:orderId/item/:productId/exchange', authenticate, authorize('customer'), async (req, res) => {
    try {
        const { reason } = req.body;
        const order = await Order.findById(req.params.orderId)
            .populate('items.product', 'returnPolicy');

        if (!order) {
            return res.status(404).json({
                success: false,
                message: 'Order not found'
            });
        }

        if (order.customer.toString() !== req.user._id.toString()) {
            return res.status(403).json({
                success: false,
                message: 'Not authorized'
            });
        }

        const itemIndex = order.items.findIndex(
            item => item.product._id.toString() === req.params.productId
        );

        if (itemIndex === -1) {
            return res.status(404).json({
                success: false,
                message: 'Item not found in order'
            });
        }

        const item = order.items[itemIndex];

        // Check return policy
        if (item.product.returnPolicy === 'non-returnable') {
            return res.status(400).json({
                success: false,
                message: 'This product is non-returnable'
            });
        }

        item.exchangeRequest = {
            requested: true,
            reason,
            status: 'pending',
            requestedAt: new Date()
        };

        await order.save();

        res.json({
            success: true,
            message: 'Exchange request submitted',
            order
        });
    } catch (error) {
        console.error('Exchange request error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error'
        });
    }
});

// Update exchange request status (Seller)
router.put('/:orderId/item/:productId/exchange', authenticate, authorize('seller'), async (req, res) => {
    try {
        const { status } = req.body;
        const order = await Order.findById(req.params.orderId);

        if (!order) {
            return res.status(404).json({
                success: false,
                message: 'Order not found'
            });
        }

        const itemIndex = order.items.findIndex(
            item => item.product.toString() === req.params.productId &&
                item.seller.toString() === req.user._id.toString()
        );

        if (itemIndex === -1) {
            return res.status(404).json({
                success: false,
                message: 'Item not found or not authorized'
            });
        }

        if (!order.items[itemIndex].exchangeRequest.requested) {
            return res.status(400).json({
                success: false,
                message: 'No exchange request found'
            });
        }

        order.items[itemIndex].exchangeRequest.status = status;
        await order.save();

        res.json({
            success: true,
            message: 'Exchange request updated',
            order
        });
    } catch (error) {
        console.error('Update exchange error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error'
        });
    }
});

export default router;
