import mongoose from 'mongoose';
const groupActivitySchema = new mongoose.Schema({ group: { type: mongoose.Schema.Types.ObjectId, ref: 'Group', required: true, index: true }, actor: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }, type: { type: String, required: true, maxlength: 60 }, summary: { type: String, required: true, trim: true, maxlength: 300 }, dedupeKey: { type: String, required: true, unique: true }, metadata: { type: mongoose.Schema.Types.Mixed, default: {} } }, { timestamps: true });
groupActivitySchema.index({ group: 1, createdAt: -1 });
export const GroupActivity = mongoose.models.GroupActivity || mongoose.model('GroupActivity', groupActivitySchema);
