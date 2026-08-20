// block user feature 
const User = require('../models/UserModel');
const Flight = require('../models/FlightModel');
const Booking = require('../models/BookingModel')

const listUsers = async (req,res,next) => {
    try {
        const users = await User.find();
        res.status(200).json({
            users, 
            count: users.length
        })
        
    } catch (error) {
        next(error)
    }
}

const blockUser = async (req, res, next) => {
    try {
        const user = await User.findById(req.params.id);

        if (!user) {
            return res.status(404).json({
                message: 'User does not exists'
            })
        }

        if(user.role === 'Admin'){
            return res.status(400).json({
                message:'You cannot block admin'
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
            flightType,
            departureDate,
            arrivalDate,
            departureTime,
            arrivalTime,
            duration,
            price,
            totalSeats,
            availableSeats,

        } = req.body;

        if (!departureDate || !arrivalDate || !departureTime || !arrivalTime) {
            return res.status(400).json({
                message: 'Departure date, arrival date, departure time and arrival time are required'
            });
        }

        const parsedDepartureDate = new Date(departureDate);
        const parsedArrivalDate = new Date(arrivalDate);
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        const departureDay = new Date(parsedDepartureDate);
        departureDay.setHours(0, 0, 0, 0);

        const arrivalDay = new Date(parsedArrivalDate);
        arrivalDay.setHours(0, 0, 0, 0);

        if (Number.isNaN(parsedDepartureDate.getTime()) || Number.isNaN(parsedArrivalDate.getTime())) {
            return res.status(400).json({
                message: 'Invalid departure date or arrival date'
            });
        }

        if (departureDay < today || arrivalDay < today) {
            return res.status(400).json({
                message: 'Departure date and arrival date cannot be before today'
            });
        }

        if (arrivalDay < departureDay) {
            return res.status(400).json({
                message: 'Arrival date cannot be before departure date'
            });
        }

        const parseTimeToDate = (dateValue, timeValue) => {
            const [hours, minutes] = String(timeValue).split(':').map(Number);

            if (Number.isNaN(hours) || Number.isNaN(minutes)) {
                return null;
            }

            const combinedDate = new Date(dateValue);
            combinedDate.setHours(hours, minutes, 0, 0);

            return combinedDate;
        };

        const parsedDepartureDateTime = parseTimeToDate(parsedDepartureDate, departureTime);
        const parsedArrivalDateTime = parseTimeToDate(parsedArrivalDate, arrivalTime);

        if (!parsedDepartureDateTime || !parsedArrivalDateTime) {
            return res.status(400).json({
                message: 'Invalid departure time or arrival time'
            });
        }

        const now = new Date();

        if (departureDay.getTime() === today.getTime() && parsedDepartureDateTime < now) {
            return res.status(400).json({
                message: 'Departure time cannot be before current time'
            });
        }

        if (arrivalDay.getTime() === today.getTime() && parsedArrivalDateTime < now) {
            return res.status(400).json({
                message: 'Arrival time cannot be before current time'
            });
        }

        if (arrivalDay.getTime() === departureDay.getTime() && parsedArrivalDateTime <= parsedDepartureDateTime) {
            return res.status(400).json({
                message: 'Arrival time must be after departure time'
            });
        }

        
        const flight = await Flight.create({
            flightNumber,
            airlineName,
            departureAirport,
            arrivalAirport,
            flightType,
            departureDate,
            arrivalDate,
            departureTime,
            arrivalTime,
            duration,
            price,
            totalSeats,
            availableSeats
        });

        res.status(200).json({
            message: 'Flight created',
            flight
        })
    } catch (error) {
        next(error)
    }
}

const listFlight = async (req,res,next) => {
    try {
        const flights = await Flight.find();

        res.status(200).json({
            flights, 
            count:flights.length
        })
    } catch (error) {
        next(error)
    }
}

const updateFlight = async (req, res, next) => {
    try {
        const flight = await Flight.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true
            }
        );

        if (!flight) {
            return res.status(404).json({
                message: 'Flight not found'
            })
        }

        res.status(200).json({
            message: 'Flight updated successfully',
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

module.exports = { listUsers, blockUser, unBlockUser, createFlight, updateFlight, cancelFlight, viewBookings, viewBookingById, listFlight};
