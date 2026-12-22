import mongoose from 'mongoose';
const schema = new mongoose.Schema({ user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true, index: true }, monthKey: { type: String, required: true }, balance: { type: Number, required: true, min: 0 }, allowance: { type: Number, required: true, min: 0 }, used: { type: Number, required: true, min: 0, default: 0 }, renewalAt: { type: Date, required: true } }, { timestamps: true });
export const AiCreditAccount = mongoose.models.AiCreditAccount || mongoose.model('AiCreditAccount', schema);
