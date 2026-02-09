import mongoose from 'mongoose';

const staycationSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    type: {
        type: String,
        enum: ['villa', 'apartment', 'cottage', 'cabin', 'resort'],
        required: true
    },
    location: {
        city: String,
        country: String,
        address: String
    },
    description: String,
    images: [String],
    rating: {
        type: Number,
        min: 0,
        max: 5,
        default: 0
    },
    reviewCount: {
        type: Number,
        default: 0
    },
    pricePerNight: {
        type: Number,
        required: true
    },
    capacity: Number,
    bedrooms: Number,
    bathrooms: Number,
    amenities: [String],
    featured: {
        type: Boolean,
        default: false
    },
    available: {
        type: Boolean,
        default: true
    }
}, { timestamps: true });

export default mongoose.model('Staycation', staycationSchema);
