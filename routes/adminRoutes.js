const express = require('express');
const router = express.Router();

const { authRole } = require('../middlewares/roleMiddleware')
const { blockUser, unBlockUser } = require('../controllers/adminController');
const { protect } = require('../middlewares/authMiddleware');

router.post('/block/:id', protect, authRole('admin'), blockUser)
router.post('/unblock/:id', protect, authRole('admin'), unBlockUser)


module.exports = router;