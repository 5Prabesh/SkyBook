const express = require('express');
const router = express.Router();

const { authRole } = require('../middlewares/roleMiddleware')
const { listUsers, blockUser, unBlockUser, createFlight, updateFlight, cancelFlight, viewBookings, viewBookingById, listFlight } = require('../controllers/adminController');
const { protect } = require('../middlewares/authMiddleware');


//blocking
router.get('/list-users', protect, authRole('Admin'), listUsers)
router.post('/block/:id', protect, authRole('Admin'), blockUser)
router.post('/unblock/:id', protect, authRole('Admin'), unBlockUser)

//flight 
router.post('/flight/create', protect, authRole('Admin'), createFlight)
router.patch('/flight/update/:id', protect, authRole('Admin'), updateFlight)
router.patch('/flight/cancel/:id', protect, authRole('Admin'), cancelFlight)
router.get('/flight/bookings', protect, authRole('Admin'), viewBookings)
router.get('/flight/bookings/:id', protect, authRole('Admin'), viewBookingById)

router.get('/flight/list', protect, authRole('Admin'), listFlight)

module.exports = router;