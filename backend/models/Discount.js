import mongoose from 'mongoose';

const discountSchema = new mongoose.Schema({
    code: {
        type: String,
        required: [true, 'Discount code is required'],
        unique: true,
        uppercase: true,
        trim: true
    },
    name: {
        type: String,
        required: [true, 'Discount name is required'],
        trim: true
    },
    description: {
        type: String
    },
    type: {
        type: String,
        enum: ['percentage', 'fixed'],
        required: true
    },
    value: {
        type: Number,
        required: true,
        min: 0
    },
    maxDiscount: {
        type: Number,
        min: 0
    },
    minOrderValue: {
        type: Number,
        default: 0,
        min: 0
    },
    applicableFor: {
        type: String,
        enum: ['all', 'specific-products', 'specific-categories'],
        default: 'all'
    },
    products: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Product'
    }],
    categories: [{
        type: String
    }],
    createdBy: {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true
        },
        role: {
            type: String,
            enum: ['admin', 'seller'],
            required: true
        }
    },
    seller: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    },
    validFrom: {
        type: Date,
        required: true
    },
    validUntil: {
        type: Date,
        required: true
    },
    usageLimit: {
        total: {
            type: Number,
            min: 0
        },
        perUser: {
            type: Number,
            min: 0
        }
    },
    usageCount: {
        type: Number,
        default: 0,
        min: 0
    },
    isActive: {
        type: Boolean,
        default: true
    },
    displayTag: {
        type: String,
        enum: ['Festival Offer', 'Seller Special Discount', 'Limited Time Offer', 'New Customer Offer', 'Seasonal Sale'],
        default: 'Limited Time Offer'
    }
}, {
    timestamps: true
});

// Index for active discounts
discountSchema.index({ code: 1, isActive: 1 });
discountSchema.index({ validFrom: 1, validUntil: 1 });
discountSchema.index({ seller: 1, isActive: 1 });

// Method to check if discount is valid
discountSchema.methods.isValid = function () {
    const now = new Date();

    if (!this.isActive) return false;
    if (now < this.validFrom || now > this.validUntil) return false;
    if (this.usageLimit.total && this.usageCount >= this.usageLimit.total) return false;

    return true;
};

const Discount = mongoose.model('Discount', discountSchema);

export default Discount;
