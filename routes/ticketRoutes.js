const express = require('express');
const router = express.Router();

const {bookFlight,viewListedTickets,viewListedTicketsById,cancelBooking} = require('../controllers/ticketBookingController');
const {protect} = require('../middlewares/authMiddleware');



router.post('/book',protect, bookFlight);
router.patch('/ticket-cancel/:id',protect, cancelBooking)
router.get('/ticket-list', viewListedTickets);
router.get('/ticket-list/:id', viewListedTicketsById);


module.exports = router;