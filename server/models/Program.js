import mongoose from 'mongoose';

const programSchema = new mongoose.Schema({
    title: { type: String, required: true },
    description: { type: String, required: true },
    category: { type: String, enum: ['Beginner', 'Intermediate', 'Advanced', 'Expert'], required: true },
    duration: { type: String, required: true },
    price: { type: Number, required: true },
    modules: [{
        title: String,
        description: String,
        duration: String
    }],
    benefits: [String],
    requirements: [String],
    instructor: {
        name: String,
        bio: String,
        image: String
    },
    startDate: Date,
    endDate: Date,
    capacity: Number,
    enrolled: { type: Number, default: 0 }
}, { timestamps: true });

export default mongoose.model('Program', programSchema);
