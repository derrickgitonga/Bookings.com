import mongoose from 'mongoose';

const bookingSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    itemType: { type: String, enum: ['tour', 'program', 'event'], required: true },
    itemId: { type: mongoose.Schema.Types.ObjectId, required: true },
    participants: { type: Number, required: true },
    totalPrice: { type: Number, required: true },
    status: { type: String, enum: ['pending', 'confirmed', 'cancelled'], default: 'pending' },
    paymentStatus: { type: String, enum: ['pending', 'paid', 'refunded'], default: 'pending' },
    specialRequests: String,
    contactInfo: {
        name: String,
        email: String,
        phone: String
    }
}, { timestamps: true });

export default mongoose.model('Booking', bookingSchema);
