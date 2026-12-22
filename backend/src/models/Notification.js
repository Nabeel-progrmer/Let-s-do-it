import mongoose from 'mongoose';
const notificationSchema = new mongoose.Schema({ recipient: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true }, group: { type: mongoose.Schema.Types.ObjectId, ref: 'Group', default: null }, type: { type: String, required: true, maxlength: 60 }, title: { type: String, required: true, maxlength: 160 }, body: { type: String, required: true, maxlength: 500 }, readAt: { type: Date, default: null }, dedupeKey: { type: String, required: true, unique: true } }, { timestamps: true });
notificationSchema.index({ recipient: 1, createdAt: -1 });
export const Notification = mongoose.models.Notification || mongoose.model('Notification', notificationSchema);
