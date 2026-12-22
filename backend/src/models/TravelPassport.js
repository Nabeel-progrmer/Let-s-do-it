import mongoose from 'mongoose';
const passportSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true, index: true },
  publicSharingEnabled: { type: Boolean, default: false },
  shareTokenHash: { type: String, default: '', select: false },
  sharedAt: { type: Date, default: null }
}, { timestamps: true });
export const TravelPassport = mongoose.models.TravelPassport || mongoose.model('TravelPassport', passportSchema);
