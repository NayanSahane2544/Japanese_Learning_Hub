const router = require('express').Router(); const c = require('../controllers/contentController');
router.get('/summary', c.summary); router.get('/:level/:category', c.list);
module.exports = router;
