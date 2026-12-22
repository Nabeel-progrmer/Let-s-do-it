import mongoose from 'mongoose';
const travelMemorySchema = new mongoose.Schema({
  owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  category: { type: String, enum: ['preference', 'destination', 'accommodation', 'food', 'transport', 'budget', 'accessibility', 'experience', 'decision', 'trip_note', 'lesson'], required: true },
  content: { type: String, required: true, trim: true, maxlength: 1200 },
  sourceType: { type: String, enum: ['explicit', 'user_fact', 'trip_context', 'ai_suggestion', 'conversation'], default: 'explicit' },
  sourceConversation: { type: mongoose.Schema.Types.ObjectId, ref: 'Conversation', default: null },
  trip: { type: mongoose.Schema.Types.ObjectId, ref: 'Trip', default: null },
  confidence: { type: Number, min: 0, max: 1, default: 1 },
  relevance: { type: Number, min: 0, max: 1, default: 0.5 },
  version: { type: Number, min: 1, default: 1 },
  active: { type: Boolean, default: true, index: true },
  lastUsedAt: { type: Date, default: null }
}, { timestamps: true });
travelMemorySchema.index({ owner: 1, active: 1, category: 1, updatedAt: -1 });
travelMemorySchema.index({ owner: 1, trip: 1, updatedAt: -1 });
export const TravelMemory = mongoose.models.TravelMemory || mongoose.model('TravelMemory', travelMemorySchema);
