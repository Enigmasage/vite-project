import mongoose from 'mongoose';

const awarenessSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'Title is required'],
        trim: true
    },
    slug: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true
    },
    content: {
        type: String,
        required: [true, 'Content is required']
    },
    excerpt: {
        type: String,
        required: true
    },
    featuredImage: {
        url: {
            type: String,
            required: true
        },
        publicId: String
    },
    category: {
        type: String,
        enum: ['Artisan Stories', 'Craft Techniques', 'Cultural Heritage', 'Sustainability', 'Women Empowerment'],
        required: true
    },
    tags: [{
        type: String,
        trim: true
    }],
    author: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    },
    relatedArtisans: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Artisan'
    }],
    relatedProducts: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Product'
    }],
    isPublished: {
        type: Boolean,
        default: false
    },
    publishedAt: {
        type: Date
    },
    views: {
        type: Number,
        default: 0
    },
    featuredOrder: {
        type: Number,
        default: 0
    }
}, {
    timestamps: true
});

// Generate slug from title
awarenessSchema.pre('save', function (next) {
    if (this.isModified('title') && !this.slug) {
        this.slug = this.title
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/(^-|-$)/g, '');
    }

    if (this.isModified('isPublished') && this.isPublished && !this.publishedAt) {
        this.publishedAt = new Date();
    }

    next();
});

// Index for queries
awarenessSchema.index({ slug: 1 });
awarenessSchema.index({ isPublished: 1, publishedAt: -1 });
awarenessSchema.index({ category: 1, isPublished: 1 });

const Awareness = mongoose.model('Awareness', awarenessSchema);

export default Awareness;
