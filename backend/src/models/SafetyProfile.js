import mongoose from 'mongoose';

const trustedContactSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, maxlength: 120 },
  phone: { type: String, required: true, trim: true, maxlength: 40 },
  email: { type: String, default: '', trim: true, maxlength: 160 },
  relationship: { type: String, default: '', trim: true, maxlength: 80 }
}, { _id: true });

const savedDestinationSchema = new mongoose.Schema({
  countryCode: { type: String, required: true, uppercase: true, minlength: 2, maxlength: 2 },
  countryName: { type: String, required: true, trim: true, maxlength: 120 },
  savedAt: { type: Date, default: Date.now }
}, { _id: false });

const safetyProfileSchema = new mongoose.Schema({
  owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true, index: true },
  trustedContacts: { type: [trustedContactSchema], default: [] },
  savedDestinations: { type: [savedDestinationSchema], default: [] },
  emergencyGuidance: { type: String, default: 'If you are in immediate danger, contact verified local emergency services first.' },
  lastSyncedAt: { type: Date, default: null }
}, { timestamps: true });

export const SafetyProfile = mongoose.models.SafetyProfile || mongoose.model('SafetyProfile', safetyProfileSchema);
