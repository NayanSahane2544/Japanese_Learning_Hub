const StudyContent = require('../models/StudyContent');
const validLevels = ['N5','N4'];
const validCategories = ['kanji','vocabulary','jukugo','verbs','i-adjectives','na-adjectives','adverbs','particles','counters','grammar','unit-titles'];
exports.list = async (req, res, next) => {
  try {
    const level = req.params.level.toUpperCase(), category = req.params.category.toLowerCase();
    if (!validLevels.includes(level) || !validCategories.includes(category)) return res.status(400).json({ message: 'Unknown level or content category.' });
    const filter = { level, category };
    if (req.query.lesson) filter.lesson = Number(req.query.lesson);
    const page = Math.max(1, Number(req.query.page) || 1), limit = Math.min(100, Math.max(1, Number(req.query.limit) || 100));
    const [items, total] = await Promise.all([StudyContent.find(filter).sort({ lesson: 1, _id: 1 }).skip((page-1)*limit).limit(limit).lean(), StudyContent.countDocuments(filter)]);
    res.json({ level, category, page, limit, total, items: items.map(x => x.item) });
  } catch (e) { next(e); }
};
exports.summary = async (_req, res, next) => {
  try { const data = await StudyContent.aggregate([{ $group: { _id: { level: '$level', category: '$category' }, count: { $sum: 1 } } }, { $sort: { '_id.level': 1, '_id.category': 1 } }]); res.json({ counts: data }); }
  catch (e) { next(e); }
};
