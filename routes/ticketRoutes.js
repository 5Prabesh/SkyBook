const express = require('express');
const router = express.Router();

const {bookFlight,viewListedFlights,viewListedFlightById,searchFlight,cancelBooking} = require('../controllers/ticketBookingController');
const {protect} = require('../middlewares/authMiddleware');



router.post('/book',protect, bookFlight);
router.get('/search', searchFlight);
router.patch('/ticket-cancel/:id',protect, cancelBooking)
router.get('/ticket-list', viewListedFlights);
router.get('/ticket-list/:id', viewListedFlightById);


module.exports = router;