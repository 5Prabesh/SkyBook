const express = require('express');
const router = express.Router();

const { authRole } = require('../middlewares/roleMiddleware')
const { blockUser, unBlockUser, createFlight,cancelFlight } = require('../controllers/adminController');
const { protect } = require('../middlewares/authMiddleware');


//blocking
router.post('/block/:id', protect, authRole('admin'), blockUser)
router.post('/unblock/:id', protect, authRole('admin'), unBlockUser)

//flight 
router.post('/flight/create', protect, authRole('admin'), createFlight)
router.patch('/flight/cancel/:id', protect, authRole('admin'), cancelFlight)

module.exports = router;