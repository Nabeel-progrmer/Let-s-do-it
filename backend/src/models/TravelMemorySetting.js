import mongoose from 'mongoose';
const settingSchema = new mongoose.Schema({ user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true, index: true }, enabled: { type: Boolean, default: true } }, { timestamps: true });
export const TravelMemorySetting = mongoose.models.TravelMemorySetting || mongoose.model('TravelMemorySetting', settingSchema);
