const Flight = require('../models/FlightModel');
const Booking = require('../models/BookingModel');


const bookFlight = async (req, res, next) => {
    const { flightId } = req.body;

    const flight = await Flight.findById(flightId);

    if (!flight) {
        return res.status(404).json({
            message: 'Flight not found'
        })
    }

    if (flight.availableSeats <= 0) {
        return res.status(400).json({
            message: 'No seats available'
        })
    }

    const booking = await Booking.create({
        user: req.user.id,
        flight: flight._id,

        // Passenger Information
        passengerName: req.user.name,
        passengerPhone: req.user.phoneNumber,
        passengerPassport: req.user.passportNumber,

        // Flight Snapshot
        flightNumber: flight.flightNumber,
        airline: flight.airline,
        departureAirport: flight.departureAirport,
        arrivalAirport: flight.arrivalAirport,
        departureDate: flight.departureDate,
        departureTime: flight.departureTime,
        arrivalTime: flight.arrivalTime,
        duration: flight.duration,

        // Payment
        totalPrice: flight.price,

        // Status
        // paymentStatus: "Pending",      // or "Paid"
        bookingStatus: "Booked",

        bookingReference: "BK" + Date.now()
    });

    flight.availableSeats -= 1;
    await flight.save();

    res.status(201).json({
        message: 'Flight booked successfully',
        booking
    })
}

module.exports = { bookFlight };