import mongoose from 'mongoose';

const activitySchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true, maxlength: 160 },
  description: { type: String, default: '', trim: true, maxlength: 1000 },
  destinationId: { type: String, default: '', trim: true, maxlength: 120 },
  place: { type: String, default: '', trim: true, maxlength: 160 },
  address: { type: String, default: '', trim: true, maxlength: 300 },
  coordinates: { latitude: { type: Number, min: -90, max: 90 }, longitude: { type: Number, min: -180, max: 180 } },
  startTime: { type: String, default: '', match: /^$|^([01]\d|2[0-3]):[0-5]\d$/ },
  endTime: { type: String, default: '', match: /^$|^([01]\d|2[0-3]):[0-5]\d$/ },
  category: { type: String, default: '', trim: true, maxlength: 60 },
  notes: { type: String, default: '', trim: true, maxlength: 1000 },
  estimatedDurationMinutes: { type: Number, min: 1, max: 1440 },
  order: { type: Number, required: true, min: 0 }
}, { _id: true });

const daySchema = new mongoose.Schema({
  dayNumber: { type: Number, required: true, min: 1 },
  date: { type: Date, required: true },
  title: { type: String, default: '', trim: true, maxlength: 160 },
  destinationId: { type: String, default: '', trim: true, maxlength: 120 },
  notes: { type: String, default: '', trim: true, maxlength: 1000 },
  activities: { type: [activitySchema], default: [] }
}, { _id: true });

const budgetAllocationSchema = new mongoose.Schema({
  category: { type: String, required: true, trim: true, maxlength: 80 },
  amountMinor: { type: Number, required: true, min: 0, max: 1000000000000 }
}, { _id: false });

const preparationItemSchema = new mongoose.Schema({
  label: { type: String, required: true, trim: true, maxlength: 160 },
  completed: { type: Boolean, default: false },
  notes: { type: String, default: '', trim: true, maxlength: 300 }
}, { _id: true });

const tripSchema = new mongoose.Schema({
  owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  title: { type: String, required: true, trim: true, maxlength: 160 },
  description: { type: String, default: '', trim: true, maxlength: 1000 },
  origin: { type: String, default: '', trim: true, maxlength: 160 },
  destinationIds: { type: [String], required: true, validate: [(value) => value.length > 0 && value.length <= 20, 'At least one destination is required.'] },
  startDate: { type: Date, required: true },
  endDate: { type: Date, required: true },
  travellerCount: { type: Number, required: true, min: 1, max: 50 },
  preferences: { type: String, default: '', trim: true, maxlength: 1000 },
  budget: {
    currency: { type: String, default: 'USD', uppercase: true, match: /^[A-Z]{3}$/ },
    totalMinor: { type: Number, default: 0, min: 0, max: 1000000000000 },
    allocations: { type: [budgetAllocationSchema], default: [] }
  },
  packingList: { type: [preparationItemSchema], default: [] },
  preparationChecklist: { type: [preparationItemSchema], default: [] },
  personalizationEnabled: { type: Boolean, default: true },
  status: { type: String, enum: ['planning', 'ready', 'completed'], default: 'planning' },
  itinerary: { type: [daySchema], default: [] }
}, { timestamps: true });

tripSchema.index({ owner: 1, updatedAt: -1 });
tripSchema.index({ owner: 1, startDate: 1 });

export const Trip = mongoose.models.Trip || mongoose.model('Trip', tripSchema);
