const express = require('express');
const router = express.Router();

const { authRole } = require('../middlewares/roleMiddleware')
const { blockUser, unBlockUser, createFlight } = require('../controllers/adminController');
const { protect } = require('../middlewares/authMiddleware');


//blocking
router.post('/block/:id', protect, authRole('admin'), blockUser)
router.post('/unblock/:id', protect, authRole('admin'), unBlockUser)

//flight 
router.post('/flight/create', protect, authRole('admin'), createFlight)

module.exports = router;