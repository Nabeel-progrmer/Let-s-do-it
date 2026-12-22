import mongoose from 'mongoose';

const usageSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  conversation: { type: mongoose.Schema.Types.ObjectId, ref: 'Conversation', index: true },
  provider: { type: String, required: true, maxlength: 40 },
  model: { type: String, required: true, maxlength: 160 },
  status: { type: String, enum: ['success', 'error'], required: true },
  inputTokens: { type: Number, min: 0 },
  outputTokens: { type: Number, min: 0 },
  durationMs: { type: Number, min: 0, required: true },
  errorCategory: { type: String, maxlength: 80 }
}, { timestamps: true });
usageSchema.index({ user: 1, createdAt: -1 });
export const AiUsage = mongoose.models.AiUsage || mongoose.model('AiUsage', usageSchema);
