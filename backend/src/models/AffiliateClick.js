import mongoose from 'mongoose';
const schema = new mongoose.Schema({ provider: { type: mongoose.Schema.Types.ObjectId, ref: 'AffiliateProvider', required: true }, user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null }, destinationId: { type: String, default: '' }, consented: { type: Boolean, required: true }, createdAt: { type: Date, default: Date.now } });
schema.index({ provider: 1, createdAt: -1 });
export const AffiliateClick = mongoose.models.AffiliateClick || mongoose.model('AffiliateClick', schema);
