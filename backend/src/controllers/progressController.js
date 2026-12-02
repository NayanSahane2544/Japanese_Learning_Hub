const Progress = require('../models/Progress');
exports.list = async (req, res, next) => { try { const rows = await Progress.find({ user: req.user.id }).sort({ updatedAt: -1 }).lean(); res.json({ progress: rows }); } catch (e) { next(e); } };
exports.save = async (req, res, next) => {
  try {
    const { level, section, status, score, durationSeconds, notes } = req.body;
    if (!['N5','N4'].includes(level) || !section?.trim()) return res.status(400).json({ message: 'A valid level and section are required.' });
    const update = { status: status || 'started', durationSeconds: Math.max(0, Number(durationSeconds) || 0) };
    if (score !== undefined && score !== '') update.score = Math.max(0, Math.min(100, Number(score)));
    if (notes !== undefined) update.notes = notes;
    const item = await Progress.findOneAndUpdate({ user: req.user.id, level, section: section.trim() }, { $set: update, $setOnInsert: { user: req.user.id, level, section: section.trim() } }, { new: true, upsert: true, runValidators: true });
    res.json({ message: 'Study progress saved.', item });
  } catch (e) { next(e); }
};
exports.remove = async (req, res, next) => { try { const result = await Progress.deleteOne({ _id: req.params.id, user: req.user.id }); if (!result.deletedCount) return res.status(404).json({ message: 'Progress item not found.' }); res.json({ message: 'Progress item deleted.' }); } catch (e) { next(e); } };
