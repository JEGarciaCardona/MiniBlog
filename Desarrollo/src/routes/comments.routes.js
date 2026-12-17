const router = require('express').Router();
const controller = require('../controllers/comments.controller');

router.get('/', controller.getAll);
router.post('/', controller.create);

module.exports = router;
