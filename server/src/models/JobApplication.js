import mongoose from 'mongoose';

const jobApplicationSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  company: { type: String, required: true, trim: true, maxlength: 120 },
  role: { type: String, required: true, trim: true, maxlength: 120 },
  status: { type: String, enum: ['Applied', 'Interview', 'Offer', 'Rejected', 'Wishlist'], default: 'Applied' },
  appliedDate: { type: Date, default: Date.now },
  jobUrl: { type: String, trim: true, default: '' },
  location: { type: String, trim: true, default: '' },
  notes: { type: String, trim: true, maxlength: 2000, default: '' }
}, { timestamps: true });

jobApplicationSchema.index({ user: 1, company: 1 });
export default mongoose.model('JobApplication', jobApplicationSchema);
