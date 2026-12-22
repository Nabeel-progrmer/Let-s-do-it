import mongoose from 'mongoose';
const schema = new mongoose.Schema({ user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true }, type: { type: String, enum: ['allocation', 'deduction', 'refund'], required: true }, amount: { type: Number, required: true, min: 1 }, monthKey: { type: String, required: true }, requestId: { type: String, required: true, unique: true, index: true }, reason: { type: String, required: true, maxlength: 120 }, metadata: { type: mongoose.Schema.Types.Mixed, default: undefined } }, { timestamps: true });
schema.index({ user: 1, createdAt: -1 });
export const AiCreditLedger = mongoose.models.AiCreditLedger || mongoose.model('AiCreditLedger', schema);
