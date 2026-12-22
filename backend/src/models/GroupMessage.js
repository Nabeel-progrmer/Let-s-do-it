import mongoose from 'mongoose';
const groupMessageSchema = new mongoose.Schema({ group: { type: mongoose.Schema.Types.ObjectId, ref: 'Group', required: true, index: true }, author: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }, content: { type: String, required: true, trim: true, maxlength: 4000 }, editedAt: { type: Date, default: null }, deletedAt: { type: Date, default: null } }, { timestamps: true });
groupMessageSchema.index({ group: 1, createdAt: -1 });
export const GroupMessage = mongoose.models.GroupMessage || mongoose.model('GroupMessage', groupMessageSchema);
