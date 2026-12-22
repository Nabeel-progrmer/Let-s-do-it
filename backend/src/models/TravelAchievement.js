import mongoose from 'mongoose';
const travelAchievementSchema = new mongoose.Schema({
  owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  key: { type: String, required: true, trim: true, maxlength: 80 },
  title: { type: String, required: true, maxlength: 160 },
  description: { type: String, required: true, maxlength: 400 },
  unlockedAt: { type: Date, default: Date.now },
  evidence: { type: mongoose.Schema.Types.Mixed, default: {} }
}, { timestamps: true });
travelAchievementSchema.index({ owner: 1, key: 1 }, { unique: true });
export const TravelAchievement = mongoose.models.TravelAchievement || mongoose.model('TravelAchievement', travelAchievementSchema);
