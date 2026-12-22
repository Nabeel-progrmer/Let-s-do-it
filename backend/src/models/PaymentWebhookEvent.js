import mongoose from 'mongoose';
const webhookSchema = new mongoose.Schema({ provider: { type: String, required: true }, eventId: { type: String, required: true }, eventType: { type: String, required: true }, processedAt: { type: Date, default: null }, status: { type: String, enum: ['received', 'processed', 'ignored', 'failed'], default: 'received' }, payloadHash: { type: String, required: true }, failureCode: { type: String, default: '' } }, { timestamps: true });
webhookSchema.index({ provider: 1, eventId: 1 }, { unique: true });
export const PaymentWebhookEvent = mongoose.models.PaymentWebhookEvent || mongoose.model('PaymentWebhookEvent', webhookSchema);
