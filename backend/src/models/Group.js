import mongoose from 'mongoose';

const memberSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  role: { type: String, enum: ['owner', 'admin', 'member', 'viewer'], default: 'member' },
  status: { type: String, enum: ['active', 'invited', 'left'], default: 'active' },
  joinedAt: { type: Date, default: null },
  invitedAt: { type: Date, default: Date.now }
}, { _id: false });

const groupSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, maxlength: 160 },
  description: { type: String, default: '', trim: true, maxlength: 1000 },
  purpose: { type: String, default: '', trim: true, maxlength: 120 },
  coverImageUrl: { type: String, default: '', trim: true, maxlength: 500 },
  destinationIds: { type: [String], default: [], maxlength: 20 },
  startDate: { type: Date, default: null },
  endDate: { type: Date, default: null },
  owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  sharedTrip: { type: mongoose.Schema.Types.ObjectId, ref: 'Trip', default: null },
  members: { type: [memberSchema], default: [] },
  status: { type: String, enum: ['active', 'archived'], default: 'active', index: true },
  revision: { type: Number, default: 0, min: 0 }
}, { timestamps: true });
groupSchema.index({ 'members.user': 1, status: 1, updatedAt: -1 });
groupSchema.index({ owner: 1, updatedAt: -1 });
export const Group = mongoose.models.Group || mongoose.model('Group', groupSchema);
