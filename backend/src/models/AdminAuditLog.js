import mongoose from 'mongoose';
const auditSchema = new mongoose.Schema({ actor: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true }, action: { type: String, required: true, maxlength: 100 }, targetType: { type: String, required: true, maxlength: 80 }, targetId: { type: String, default: '' }, metadata: { type: mongoose.Schema.Types.Mixed, default: {} } }, { timestamps: true });
auditSchema.index({ createdAt: -1 });
export const AdminAuditLog = mongoose.models.AdminAuditLog || mongoose.model('AdminAuditLog', auditSchema);
