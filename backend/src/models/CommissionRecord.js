import mongoose from 'mongoose';
const schema = new mongoose.Schema({ provider: { type: mongoose.Schema.Types.ObjectId, ref: 'AffiliateProvider', required: true }, status: { type: String, enum: ['pending', 'confirmed', 'reversed'], default: 'pending' }, amountMinor: { type: Number, min: 0, required: true }, currency: { type: String, match: /^[A-Z]{3}$/, required: true }, externalReference: { type: String, default: '' } }, { timestamps: true });
export const CommissionRecord = mongoose.models.CommissionRecord || mongoose.model('CommissionRecord', schema);
