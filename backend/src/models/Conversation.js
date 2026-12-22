import mongoose from 'mongoose';

const conversationSchema = new mongoose.Schema({
  owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  title: { type: String, default: 'New conversation', trim: true, maxlength: 120 },
  messageCount: { type: Number, default: 0, min: 0 },
  lastMessageAt: { type: Date, default: Date.now }
}, { timestamps: true });
conversationSchema.index({ owner: 1, updatedAt: -1 });
export const Conversation = mongoose.models.Conversation || mongoose.model('Conversation', conversationSchema);
