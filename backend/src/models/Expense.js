import mongoose from 'mongoose';

const splitSchema = new mongoose.Schema({
  participant: { type: String, required: true, trim: true, maxlength: 120 },
  amountMinor: { type: Number, required: true, min: 0, max: 1000000000000 }
}, { _id: false });

const expenseSchema = new mongoose.Schema({
  trip: { type: mongoose.Schema.Types.ObjectId, ref: 'Trip', required: true, index: true },
  owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  title: { type: String, required: true, trim: true, maxlength: 160 },
  description: { type: String, default: '', trim: true, maxlength: 1000 },
  amountMinor: { type: Number, required: true, min: 1, max: 1000000000000 },
  currency: { type: String, required: true, uppercase: true, match: /^[A-Z]{3}$/ },
  expenseDate: { type: Date, required: true },
  category: { type: String, required: true, trim: true, maxlength: 80 },
  paidBy: { type: String, required: true, trim: true, maxlength: 120 },
  participants: { type: [String], default: [] },
  splits: { type: [splitSchema], default: [] },
  notes: { type: String, default: '', trim: true, maxlength: 1000 },
  idempotencyKey: { type: String, trim: true, maxlength: 200 }
}, { timestamps: true });

expenseSchema.index({ owner: 1, trip: 1, expenseDate: -1 });
expenseSchema.index({ owner: 1, trip: 1, category: 1 });
expenseSchema.index({ owner: 1, trip: 1, idempotencyKey: 1 }, { unique: true, sparse: true });

export const Expense = mongoose.models.Expense || mongoose.model('Expense', expenseSchema);
