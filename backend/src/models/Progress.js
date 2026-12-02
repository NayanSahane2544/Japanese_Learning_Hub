const mongoose = require('mongoose');
const schema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  level: { type: String, enum: ['N5','N4'], required: true },
  section: { type: String, required: true, maxlength: 80 },
  status: { type: String, enum: ['started','completed','bookmarked'], default: 'started' },
  score: { type: Number, min: 0, max: 100 },
  durationSeconds: { type: Number, min: 0, default: 0 },
  notes: { type: String, maxlength: 500 }
}, { timestamps: true });
schema.index({ user: 1, level: 1, section: 1 }, { unique: true });
module.exports = mongoose.model('Progress', schema);
