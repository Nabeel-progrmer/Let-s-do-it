import mongoose from 'mongoose';
const schema = new mongoose.Schema({ key: { type: String, required: true, unique: true }, category: { type: String, required: true }, active: { type: Boolean, default: false }, disclosure: { type: String, required: true } }, { timestamps: true });
export const AffiliateProvider = mongoose.models.AffiliateProvider || mongoose.model('AffiliateProvider', schema);
