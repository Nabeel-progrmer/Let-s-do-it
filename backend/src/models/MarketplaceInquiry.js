import mongoose from 'mongoose';
const inquirySchema = new mongoose.Schema({ listing: { type: mongoose.Schema.Types.ObjectId, ref: 'MarketplaceListing', required: true, index: true }, requester: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true }, message: { type: String, required: true, maxlength: 2000 }, status: { type: String, enum: ['open', 'responded', 'closed'], default: 'open' } }, { timestamps: true });
export const MarketplaceInquiry = mongoose.models.MarketplaceInquiry || mongoose.model('MarketplaceInquiry', inquirySchema);
