const mongoose = require('mongoose');
const schema = new mongoose.Schema({
  level: { type: String, enum: ['N5','N4'], required: true, index: true },
  category: { type: String, required: true, index: true },
  lesson: { type: Number, index: true },
  item: { type: mongoose.Schema.Types.Mixed, required: true }
}, { timestamps: true });
schema.index({ level: 1, category: 1, lesson: 1 });
module.exports = mongoose.model('StudyContent', schema);
