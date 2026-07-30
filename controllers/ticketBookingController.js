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

//view listed tickets 
const viewListedFlights = async (req, res, next) => {
    try {
        const flights = await Flight.find();
        res.status(200).json({
            flights
        })
    } catch (error) {
        next(error)
    }
}

//view listed tickets by id 
const viewListedFlightById = async (req, res, next) => {
    try {
        const flight = await Flight.findById(req.params.id);
        if (!flight) {
            return res.status(404).json({
                message: 'Flight not found'
            })
        }

        res.status(200).json({
            flight
        })
    } catch (error) {
        next(error)
    }
}


//search flights
const searchFlight = async(req,res,next) => {
    try {
        const {
            departure, 
            arrival, 
            date,
            airline
        } = req.query;

        const filter = {};

        if(departure){
            filter.departureAirport = departure;
        }

        if(arrival){
            filter.arrivalAirport = arrival;
        }

        if(date){
            filter.departure = new Date(date);
        }

        const flights = await Flight.find(filter);

        res.status(200).json({
            count: flights.length, 
            flights
        })

    } catch (error) {
        next(error)
    }
}

const cancelBooking = async (req, res, next) => {
    try {
        const booking = await Booking.findById(req.params.id);

        if (!booking) {
            return res.status(404).json({
                message: 'Booking not found'
            })
        }

        //checking if the booking belongs to the logged in user 

        if (booking.user.toString() !== req.user.id) {
            return res.status(403).json({
                message: 'You are not authorized to cancel this ticket'
            })
        }

        if (booking.bookingStatus === 'Cancelled') {
            return res.status(400).json({
                message: 'Booking is already cancelled'
            })
        }

        booking.bookingStatus = 'Cancelled';
        await booking.save();

        const flight = await Flight.findById(booking.flight);

        if (flight) {
            flight.availableSeats += 1;
            await flight.save();
        }

        res.status(200).json({
            message: 'Booking Cancelled Successfully',
            booking
        })

    } catch (error) {
        next(error)
    }
}

module.exports = { bookFlight, viewListedFlights, viewListedFlightById, cancelBooking };