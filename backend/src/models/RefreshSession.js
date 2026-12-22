import mongoose from 'mongoose';
const schema = new mongoose.Schema({ user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true }, tokenHash: { type: String, required: true, unique: true }, expiresAt: { type: Date, required: true }, revokedAt: { type: Date, default: null }, createdAt: { type: Date, default: Date.now }, userAgent: { type: String, default: '' } });
schema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });
export const RefreshSession = mongoose.models.RefreshSession || mongoose.model('RefreshSession', schema);
