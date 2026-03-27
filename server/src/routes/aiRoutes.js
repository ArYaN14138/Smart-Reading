const express = require('express');
const { protect } = require('../middleware/authMiddleware');
const { explainSelection, translateSelection } = require('../controllers/aiController');

const router = express.Router();

router.use(protect);
router.post('/explain', explainSelection);
router.post('/translate', translateSelection);

module.exports = router;
