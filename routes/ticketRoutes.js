const express = require('express');
const router = express.Router();

const {bookFlight} = require('../controllers/ticketBookingController');
const {protect} = require('../middlewares/authMiddleware')

router.post('/book',protect, bookFlight);

module.exports = router;