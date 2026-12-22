import mongoose from 'mongoose';
const userSchema = new mongoose.Schema({
  fullName: { type: String, required: true, trim: true, maxlength: 120 },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true, index: true },
  passwordHash: { type: String, required: false, select: false },
  googleSubject: { type: String, sparse: true, unique: true, index: true },
  authProviders: { type: [String], enum: ['password', 'google'], default: ['password'] },
  emailVerifiedAt: { type: Date, default: null },
  accountStatus: { type: String, enum: ['active', 'suspended', 'deletion_requested'], default: 'active', index: true },
  accountRole: { type: String, enum: ['user', 'admin'], default: 'user', index: true },
  profile: { profilePictureUrl: { type: String, default: '' }, countryOfResidence: { type: String, default: '' }, preferredLanguage: { type: String, default: '' } },
  termsAcceptedAt: { type: Date, required: true },
  privacyAcceptedAt: { type: Date, required: true },
  travelDna: {
    interests: { type: [String], default: [] }, travelStyle: { type: String, default: '' }, budgetPreference: { type: String, default: '' }, accommodationPreference: { type: String, default: '' }, travelPace: { type: String, default: '' }, preferredEnvironments: { type: [String], default: [] }, foodPreferences: { type: [String], default: [] }, customFoodPreference: { type: String, default: '' }, travelPriorities: { type: [String], default: [] }, onboardingCompleted: { type: Boolean, default: false }, personalizationEnabled: { type: Boolean, default: true }, updatedAt: { type: Date, default: null }
  }
}, { timestamps: true });
export const User = mongoose.models.User || mongoose.model('User', userSchema);
