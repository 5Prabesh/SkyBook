// block user feature 
const User = require('../models/UserModel');
const Flight = require('../models/FlightModel');
const Booking = require('../models/BookingModel')

const blockUser = async (req, res, next) => {
    try {


        const user = await User.findById(req.params.id);

        if (!user) {
            return res.status(404).json({
                message: 'User does not exists'
            })
        }

        user.userBlock = true;
        await user.save();

        res.status(200).json({
            message: 'User blocked successfully'
        })


    } catch (error) {
        next(error)
    }
}

const unBlockUser = async (req, res, next) => {
    try {


        const user = await User.findById(req.params.id);

        if (!user) {
            return res.status(404).json({
                message: 'User does not exists'
            })
        }

        user.userBlock = false;
        await user.save();

        res.status(200).json({
            message: 'User unblocked successfully'
        })


    } catch (error) {
        next(error)
    }
}

//create flight 
const createFlight = async (req, res, next) => {
    try {
        const {
            flightNumber,
            airlineName,
            departureAirport,
            arrivalAirport,
            departure,
            departureTime,
            arrivalTime,
            duration,
            price,
            totalSeats,
            availableSeats,

        } = req.body;

        const flight = await Flight.create(req.body);

        res.status(200).json({
            message: 'Flight created',
            flight
        })
    } catch (error) {
        next(error)
    }
}

const cancelFlight = async (req, res, next) => {
    try {
        const flight = await Flight.findById(req.params.id)

        if (!flight) {
            return res.status(404).json({
                message: 'Flight not found'
            })
        }

        flight.status = 'Cancelled'
        await flight.save();

        res.status(200).json({
            message: 'Flight is cancelled'
        })

    } catch (error) {
        next(error)
    }
}

//view users booking
const viewBookings = async (req, res, next) => {
    try {
        const userBooking = await Booking.find()
            .populate('user', '_id name email Address Gender Nationality dateofbirth passportNumber phoneNumber')
            .populate('flight');

        res.status(200).json({
            userBooking
        })
    } catch (error) {
        next(error)
    }
}

//view specific user booking 
const viewBookingById = async (req, res, next) => {
    try {
        const userBooking = await Booking.findById(req.params.id)
            .populate('user', '_id name email Address Gender Nationality dateofbirth passportNumber phoneNumber')
            .populate('flight');

        if (!userBooking) {
            return res.status(404).json({
                message: 'No booking for this user'
            })
        }

        res.status(200).json({
            userBooking
        })
    } catch (error) {
        next(error);
    }
}

module.exports = { blockUser, unBlockUser, createFlight, cancelFlight, viewBookings, viewBookingById };
