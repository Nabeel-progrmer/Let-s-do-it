import mongoose from 'mongoose';

const messageSchema = new mongoose.Schema({
  conversation: { type: mongoose.Schema.Types.ObjectId, ref: 'Conversation', required: true, index: true },
  owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  role: { type: String, enum: ['user', 'assistant'], required: true },
  content: { type: String, required: true, trim: true, maxlength: 12000 },
  metadata: { type: mongoose.Schema.Types.Mixed, default: undefined }
}, { timestamps: true });
messageSchema.index({ conversation: 1, createdAt: 1 });
export const ConversationMessage = mongoose.models.ConversationMessage || mongoose.model('ConversationMessage', messageSchema);
