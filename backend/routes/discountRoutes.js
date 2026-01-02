import express from 'express';
import Discount from '../models/Discount.js';
import Product from '../models/Product.js';
import { authenticate, authorize } from '../middleware/authMiddleware.js';

const router = express.Router();

// Get all active discounts
router.get('/', async (req, res) => {
    try {
        const now = new Date();
        const discounts = await Discount.find({
            isActive: true,
            validFrom: { $lte: now },
            validUntil: { $gte: now }
        }).populate('products', 'name mainImage price');

        res.json({
            success: true,
            discounts
        });
    } catch (error) {
        console.error('Get discounts error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error'
        });
    }
});

// Validate discount code
router.post('/validate', authenticate, async (req, res) => {
    try {
        const { code, productIds } = req.body;

        const discount = await Discount.findOne({
            code: code.toUpperCase(),
            isActive: true
        });

        if (!discount) {
            return res.status(404).json({
                success: false,
                message: 'Invalid discount code'
            });
        }

        if (!discount.isValid()) {
            return res.status(400).json({
                success: false,
                message: 'Discount code has expired or reached usage limit'
            });
        }

        // Check applicability
        if (discount.applicableFor === 'specific-products') {
            const applicableProducts = productIds.filter(id =>
                discount.products.some(p => p.toString() === id)
            );

            if (applicableProducts.length === 0) {
                return res.status(400).json({
                    success: false,
                    message: 'Discount not applicable to selected products'
                });
            }
        }

        if (discount.applicableFor === 'specific-categories') {
            const products = await Product.find({ _id: { $in: productIds } });
            const applicableProducts = products.filter(p =>
                discount.categories.includes(p.category)
            );

            if (applicableProducts.length === 0) {
                return res.status(400).json({
                    success: false,
                    message: 'Discount not applicable to selected product categories'
                });
            }
        }

        res.json({
            success: true,
            discount
        });
    } catch (error) {
        console.error('Validate discount error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error'
        });
    }
});

// Create discount (Admin/Seller)
router.post('/', authenticate, authorize('admin', 'seller'), async (req, res) => {
    try {
        const discountData = {
            ...req.body,
            createdBy: {
                user: req.user._id,
                role: req.user.role
            }
        };

        // If seller, set seller field
        if (req.user.role === 'seller') {
            discountData.seller = req.user._id;
        }

        const discount = new Discount(discountData);
        await discount.save();

        res.status(201).json({
            success: true,
            message: 'Discount created successfully',
            discount
        });
    } catch (error) {
        console.error('Create discount error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error',
            error: error.message
        });
    }
});

// Get seller's discounts
router.get('/seller/my-discounts', authenticate, authorize('seller'), async (req, res) => {
    try {
        const discounts = await Discount.find({ seller: req.user._id })
            .populate('products', 'name mainImage')
            .sort('-createdAt');

        res.json({
            success: true,
            discounts
        });
    } catch (error) {
        console.error('Get seller discounts error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error'
        });
    }
});

// Get admin discounts
router.get('/admin/all', authenticate, authorize('admin'), async (req, res) => {
    try {
        const discounts = await Discount.find()
            .populate('createdBy.user', 'name email')
            .populate('products', 'name mainImage')
            .sort('-createdAt');

        res.json({
            success: true,
            discounts
        });
    } catch (error) {
        console.error('Get admin discounts error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error'
        });
    }
});

// Update discount
router.put('/:id', authenticate, authorize('admin', 'seller'), async (req, res) => {
    try {
        const discount = await Discount.findById(req.params.id);

        if (!discount) {
            return res.status(404).json({
                success: false,
                message: 'Discount not found'
            });
        }

        // Check authorization
        if (req.user.role === 'seller' && discount.seller?.toString() !== req.user._id.toString()) {
            return res.status(403).json({
                success: false,
                message: 'Not authorized to update this discount'
            });
        }

        Object.assign(discount, req.body);
        await discount.save();

        res.json({
            success: true,
            message: 'Discount updated successfully',
            discount
        });
    } catch (error) {
        console.error('Update discount error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error'
        });
    }
});

// Delete discount
router.delete('/:id', authenticate, authorize('admin', 'seller'), async (req, res) => {
    try {
        const discount = await Discount.findById(req.params.id);

        if (!discount) {
            return res.status(404).json({
                success: false,
                message: 'Discount not found'
            });
        }

        // Check authorization
        if (req.user.role === 'seller' && discount.seller?.toString() !== req.user._id.toString()) {
            return res.status(403).json({
                success: false,
                message: 'Not authorized to delete this discount'
            });
        }

        discount.isActive = false;
        await discount.save();

        res.json({
            success: true,
            message: 'Discount deleted successfully'
        });
    } catch (error) {
        console.error('Delete discount error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error'
        });
    }
});

export default router;
