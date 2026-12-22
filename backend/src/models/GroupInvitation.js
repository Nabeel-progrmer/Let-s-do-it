import mongoose from 'mongoose';
const groupInvitationSchema = new mongoose.Schema({
  group: { type: mongoose.Schema.Types.ObjectId, ref: 'Group', required: true, index: true },
  inviter: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  invitee: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
  email: { type: String, default: '', lowercase: true, trim: true, maxlength: 160 },
  tokenHash: { type: String, required: true, unique: true, index: true },
  status: { type: String, enum: ['pending', 'accepted', 'declined', 'revoked', 'expired'], default: 'pending', index: true },
  expiresAt: { type: Date, required: true, index: true },
  acceptedAt: { type: Date, default: null }
}, { timestamps: true });
groupInvitationSchema.index({ group: 1, email: 1, status: 1 });
export const GroupInvitation = mongoose.models.GroupInvitation || mongoose.model('GroupInvitation', groupInvitationSchema);
