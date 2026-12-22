import mongoose from 'mongoose';
const schema = new mongoose.Schema({ user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true }, destinationId: { type: String, required: true }, createdAt: { type: Date, default: Date.now } });
schema.index({ user: 1, destinationId: 1 }, { unique: true });
export const SavedDestination = mongoose.models.SavedDestination || mongoose.model('SavedDestination', schema);
