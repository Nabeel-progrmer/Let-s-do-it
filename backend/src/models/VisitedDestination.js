import mongoose from 'mongoose';
const visitedDestinationSchema = new mongoose.Schema({
  owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  destinationId: { type: String, required: true, trim: true, maxlength: 120 },
  name: { type: String, required: true, trim: true, maxlength: 160 },
  country: { type: String, default: '', trim: true, maxlength: 120 },
  city: { type: String, default: '', trim: true, maxlength: 120 },
  region: { type: String, default: '', trim: true, maxlength: 120 },
  visitStartDate: { type: Date, required: true },
  visitEndDate: { type: Date, default: null },
  notes: { type: String, default: '', trim: true, maxlength: 2000 },
  coordinates: { latitude: { type: Number, min: -90, max: 90 }, longitude: { type: Number, min: -180, max: 180 } },
  verificationStatus: { type: String, enum: ['user_confirmed'], default: 'user_confirmed' },
  stampStyle: { type: String, enum: ['classic', 'coast', 'mountain', 'city', 'cultural'], default: 'classic' }
}, { timestamps: true });
visitedDestinationSchema.index({ owner: 1, visitStartDate: -1 });
visitedDestinationSchema.index({ owner: 1, country: 1, visitStartDate: -1 });
export const VisitedDestination = mongoose.models.VisitedDestination || mongoose.model('VisitedDestination', visitedDestinationSchema);
