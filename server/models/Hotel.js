import mongoose from 'mongoose';

const hotelSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    location: {
        city: String,
        country: String,
        address: String,
        coordinates: {
            lat: Number,
            lng: Number
        }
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
    amenities: [String],
    roomTypes: [{
        type: String,
        beds: Number,
        capacity: Number,
        price: Number
    }],
    featured: {
        type: Boolean,
        default: false
    },
    available: {
        type: Boolean,
        default: true
    }
}, { timestamps: true });

export default mongoose.model('Hotel', hotelSchema);
