// block user feature 
const User = require('../models/UserModel');
const Flight = require('../models/FlightModel');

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
            message:'Flight is cancelled'
        })

    } catch (error) {
        next(error)
    }
}

module.exports = { blockUser, unBlockUser, createFlight, cancelFlight};
