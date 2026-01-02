import express from 'express';
import Awareness from '../models/Awareness.js';
import { authenticate, authorize } from '../middleware/authMiddleware.js';

const router = express.Router();

// Get all published awareness content
router.get('/', async (req, res) => {
    try {
        const { category, page = 1, limit = 10 } = req.query;

        const query = { isPublished: true };
        if (category) query.category = category;

        const skip = (Number(page) - 1) * Number(limit);

        const content = await Awareness.find(query)
            .populate('author', 'name')
            .populate('relatedArtisans', 'name profileImage')
            .populate('relatedProducts', 'name mainImage price')
            .sort('-featuredOrder -publishedAt')
            .skip(skip)
            .limit(Number(limit));

        const total = await Awareness.countDocuments(query);

        res.json({
            success: true,
            content,
            pagination: {
                total,
                page: Number(page),
                pages: Math.ceil(total / Number(limit))
            }
        });
    } catch (error) {
        console.error('Get awareness content error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error'
        });
    }
});

// Get single awareness content by slug
router.get('/slug/:slug', async (req, res) => {
    try {
        const content = await Awareness.findOne({
            slug: req.params.slug,
            isPublished: true
        })
            .populate('author', 'name')
            .populate('relatedArtisans', 'name profileImage specialization')
            .populate('relatedProducts', 'name mainImage price');

        if (!content) {
            return res.status(404).json({
                success: false,
                message: 'Content not found'
            });
        }

        // Increment views
        content.views += 1;
        await content.save();

        res.json({
            success: true,
            content
        });
    } catch (error) {
        console.error('Get awareness content error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error'
        });
    }
});

// Create awareness content (Admin only)
router.post('/', authenticate, authorize('admin'), async (req, res) => {
    try {
        const contentData = {
            ...req.body,
            author: req.user._id
        };

        const content = new Awareness(contentData);
        await content.save();

        res.status(201).json({
            success: true,
            message: 'Awareness content created successfully',
            content
        });
    } catch (error) {
        console.error('Create awareness content error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error',
            error: error.message
        });
    }
});

// Update awareness content (Admin only)
router.put('/:id', authenticate, authorize('admin'), async (req, res) => {
    try {
        const content = await Awareness.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!content) {
            return res.status(404).json({
                success: false,
                message: 'Content not found'
            });
        }

        res.json({
            success: true,
            message: 'Awareness content updated successfully',
            content
        });
    } catch (error) {
        console.error('Update awareness content error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error'
        });
    }
});

// Delete awareness content (Admin only)
router.delete('/:id', authenticate, authorize('admin'), async (req, res) => {
    try {
        const content = await Awareness.findByIdAndDelete(req.params.id);

        if (!content) {
            return res.status(404).json({
                success: false,
                message: 'Content not found'
            });
        }

        res.json({
            success: true,
            message: 'Awareness content deleted successfully'
        });
    } catch (error) {
        console.error('Delete awareness content error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error'
        });
    }
});

// Get all awareness content (Admin only)
router.get('/admin/all', authenticate, authorize('admin'), async (req, res) => {
    try {
        const content = await Awareness.find()
            .populate('author', 'name email')
            .sort('-createdAt');

        res.json({
            success: true,
            content
        });
    } catch (error) {
        console.error('Get all awareness content error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error'
        });
    }
});

export default router;
