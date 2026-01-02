import express from 'express';
import Artisan from '../models/Artisan.js';
import { authenticate, authorize } from '../middleware/authMiddleware.js';

const router = express.Router();

// Get all artisans
router.get('/', async (req, res) => {
    try {
        const artisans = await Artisan.find({ isActive: true })
            .populate('products', 'name mainImage price')
            .sort('-featuredOrder -createdAt');

        res.json({
            success: true,
            artisans
        });
    } catch (error) {
        console.error('Get artisans error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error'
        });
    }
});

// Get single artisan
router.get('/:id', async (req, res) => {
    try {
        const artisan = await Artisan.findById(req.params.id)
            .populate('products', 'name mainImage price category');

        if (!artisan) {
            return res.status(404).json({
                success: false,
                message: 'Artisan not found'
            });
        }

        res.json({
            success: true,
            artisan
        });
    } catch (error) {
        console.error('Get artisan error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error'
        });
    }
});

// Create artisan (Admin only)
router.post('/', authenticate, authorize('admin'), async (req, res) => {
    try {
        const artisan = new Artisan(req.body);
        await artisan.save();

        res.status(201).json({
            success: true,
            message: 'Artisan profile created successfully',
            artisan
        });
    } catch (error) {
        console.error('Create artisan error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error',
            error: error.message
        });
    }
});

// Update artisan (Admin only)
router.put('/:id', authenticate, authorize('admin'), async (req, res) => {
    try {
        const artisan = await Artisan.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!artisan) {
            return res.status(404).json({
                success: false,
                message: 'Artisan not found'
            });
        }

        res.json({
            success: true,
            message: 'Artisan profile updated successfully',
            artisan
        });
    } catch (error) {
        console.error('Update artisan error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error'
        });
    }
});

// Delete artisan (Admin only)
router.delete('/:id', authenticate, authorize('admin'), async (req, res) => {
    try {
        const artisan = await Artisan.findById(req.params.id);

        if (!artisan) {
            return res.status(404).json({
                success: false,
                message: 'Artisan not found'
            });
        }

        artisan.isActive = false;
        await artisan.save();

        res.json({
            success: true,
            message: 'Artisan profile deleted successfully'
        });
    } catch (error) {
        console.error('Delete artisan error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error'
        });
    }
});

export default router;
