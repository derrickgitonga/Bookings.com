import mongoose from 'mongoose';

const tourSchema = new mongoose.Schema({
    title: { type: String, required: true },
    description: { type: String, required: true },
    location: { type: String, required: true },
    duration: { type: String, required: true },
    difficulty: { type: String, enum: ['Easy', 'Moderate', 'Challenging', 'Expert'], required: true },
    price: { type: Number, required: true },
    maxGroupSize: { type: Number, required: true },
    images: [String],
    highlights: [String],
    included: [String],
    notIncluded: [String],
    itinerary: [{
        day: Number,
        title: String,
        description: String
    }],
    availableDates: [Date],
    featured: { type: Boolean, default: false },
    rating: { type: Number, min: 0, max: 5, default: 5 },
    reviewCount: { type: Number, default: 0 },
    guideRatio: { type: String, default: '7:1' },
    hasMedic: { type: Boolean, default: true }
}, { timestamps: true });

export default mongoose.model('Tour', tourSchema);
