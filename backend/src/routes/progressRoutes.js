const router = require('express').Router(); const c = require('../controllers/progressController'); const auth = require('../middleware/auth');
router.use(auth); router.get('/', c.list); router.post('/', c.save); router.delete('/:id', c.remove);
module.exports = router;
