import mongoose from 'mongoose';

const eventSchema = new mongoose.Schema({
    title: { type: String, required: true },
    description: { type: String, required: true },
    location: { type: String, required: true },
    date: { type: Date, required: true },
    time: { type: String, required: true },
    duration: { type: String, required: true },
    difficulty: { type: String, enum: ['Easy', 'Moderate', 'Challenging'], required: true },
    price: { type: Number, required: true },
    capacity: { type: Number, required: true },
    registered: { type: Number, default: 0 },
    meetingPoint: String,
    whatToBring: [String],
    image: String,
    category: { type: String, enum: ['Hike', 'Training', 'Community', 'Workshop'], required: true }
}, { timestamps: true });

export default mongoose.model('Event', eventSchema);
