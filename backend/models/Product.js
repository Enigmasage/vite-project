import mongoose from 'mongoose';

const productSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Product name is required'],
        trim: true
    },
    description: {
        type: String,
        required: [true, 'Product description is required']
    },
    price: {
        type: Number,
        required: [true, 'Product price is required'],
        min: [0, 'Price cannot be negative']
    },
    images: [{
        url: {
            type: String,
            required: true
        },
        publicId: String,
        isMain: {
            type: Boolean,
            default: false
        }
    }],
    mainImage: {
        type: String,
        required: true
    },
    material: {
        type: String,
        required: [true, 'Material information is required'],
        trim: true
    },
    category: {
        type: String,
        required: [true, 'Category is required'],
        enum: ['Textiles', 'Pottery', 'Jewelry', 'Home Decor', 'Paintings', 'Handicrafts', 'Accessories', 'Other']
    },
    tags: [{
        type: String,
        enum: ['Handmade', 'Eco-friendly', 'Limited Edition', 'Traditional', 'Contemporary', 'Sustainable']
    }],
    stock: {
        type: Number,
        required: [true, 'Stock quantity is required'],
        min: [0, 'Stock cannot be negative'],
        default: 0
    },
    seller: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    returnPolicy: {
        type: String,
        enum: ['returnable', 'exchange-only', 'non-returnable'],
        default: 'returnable'
    },
    dimensions: {
        length: Number,
        width: Number,
        height: Number,
        unit: {
            type: String,
            enum: ['cm', 'inch'],
            default: 'cm'
        }
    },
    weight: {
        value: Number,
        unit: {
            type: String,
            enum: ['g', 'kg'],
            default: 'g'
        }
    },
    isActive: {
        type: Boolean,
        default: true
    },
    views: {
        type: Number,
        default: 0
    },
    rating: {
        average: {
            type: Number,
            default: 0,
            min: 0,
            max: 5
        },
        count: {
            type: Number,
            default: 0
        }
    }
}, {
    timestamps: true
});

// Index for search functionality
productSchema.index({ name: 'text', description: 'text', material: 'text' });
productSchema.index({ category: 1, isActive: 1 });
productSchema.index({ seller: 1 });

const Product = mongoose.model('Product', productSchema);

export default Product;
