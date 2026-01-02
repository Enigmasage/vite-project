import mongoose from 'mongoose';

const artisanSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Artisan name is required'],
        trim: true
    },
    profileImage: {
        url: {
            type: String,
            required: true
        },
        publicId: String
    },
    bio: {
        type: String,
        required: [true, 'Bio is required']
    },
    experience: {
        years: {
            type: Number,
            required: true,
            min: 0
        },
        description: String
    },
    specialization: {
        type: String,
        required: true,
        trim: true
    },
    achievements: [{
        title: {
            type: String,
            required: true
        },
        description: String,
        year: Number
    }],
    location: {
        city: String,
        state: String
    },
    contactEmail: {
        type: String,
        trim: true,
        lowercase: true
    },
    socialMedia: {
        instagram: String,
        facebook: String,
        website: String
    },
    products: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Product'
    }],
    isActive: {
        type: Boolean,
        default: true
    },
    featuredOrder: {
        type: Number,
        default: 0
    }
}, {
    timestamps: true
});

// Index for featured artisans
artisanSchema.index({ featuredOrder: -1, isActive: 1 });

const Artisan = mongoose.model('Artisan', artisanSchema);

export default Artisan;
