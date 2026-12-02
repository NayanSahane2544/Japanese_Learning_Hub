require('dotenv').config();
const mongoose = require('mongoose'); const StudyContent = require('../src/models/StudyContent'); const data = require('../data-content.json');
const categories = {
  N5: { N5_KANJI:'kanji', N5_VOCAB:'vocabulary', N5_JUKUGO_THEMES:'jukugo', N5_VERBS:'verbs', N5_IADJ:'i-adjectives', N5_NAADJ:'na-adjectives', N5_ADV:'adverbs', N5_PARTICLES:'particles', N5_COUNTERS:'counters', N5_GRAMMAR:'grammar', N5_UNIT_TITLES:'unit-titles' },
  N4: { N4_KANJI:'kanji', N4_VOCAB:'vocabulary', N4_JUKUGO_THEMES:'jukugo', N4_VERBS:'verbs', N4_IADJ:'i-adjectives', N4_NAADJ:'na-adjectives', N4_ADV:'adverbs', N4_PARTICLES:'particles', N4_COUNTERS:'counters', N4_GRAMMAR:'grammar', N4_UNIT_TITLES:'unit-titles' }
};
function lessonOf(category, item) { if (category === 'kanji') return item.unitId || item.l; if (category === 'unit-titles') return undefined; if (category === 'jukugo') return undefined; return Array.isArray(item) ? Number(item[0]) || undefined : Number(item.l) || undefined; }
(async () => {
  await mongoose.connect(process.env.MONGODB_URI);
  const docs=[];
  for (const [level, map] of Object.entries(categories)) for (const [key, category] of Object.entries(map)) {
    const values=data[key] || [];
    for (const item of values) docs.push({ level, category, lesson: lessonOf(category,item), item });
  }
  await StudyContent.deleteMany({}); await StudyContent.insertMany(docs, { ordered: true });
  console.log(`Seeded ${docs.length} records from the original study hub.`);
  await mongoose.disconnect();
})().catch(async err => { console.error(err); await mongoose.disconnect(); process.exit(1); });
