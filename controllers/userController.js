const User = require('../models/UserModel');
const Booking = require('../models/BookingModel');
const Flight = require('../models/FlightModel')

const findUser = async (req, res, next) => {
    try {
        const user = await User.findById(req.user.id).select('-password');

        if (!user) {
            return res.status(404).json({
                message: 'User does not exists'
            })
        }

        res.status(200).json({
            user
        })
    } catch (error) {
        next(error)
    }
}

const editUser = async (req, res, next) => {
    try {
        const {
            name,
            phoneNumber,
            dateofbirth,
            Gender,
            Nationality,
            Address,
            passportNumber
        } = req.body;

        if (dateofbirth) {
            const selectedDate = new Date(dateofbirth);

            if (Number.isNaN(selectedDate.getTime())) {
                return res.status(400).json({
                    message: 'Invalid date of birth'
                });
            }

            const today = new Date();
            today.setHours(23, 59, 59, 999);

            if (selectedDate > today) {
                return res.status(400).json({
                    message: 'Date of birth cannot be in the future'
                });
            }
        }

        const updatedUser = await User.findByIdAndUpdate(
            req.user.id,
            {
                name,
                phoneNumber,
                dateofbirth,
                Gender,
                Nationality,
                Address,
                passportNumber
            },
            { new: true }
        ).select('-password');

        if (!updatedUser) {
            return res.status(404).json({
                message: 'User not found'
            })
        }

        res.status(200).json({
            message: 'User updated successfully',
            user: updatedUser
        });

    } catch (error) {
        next(error);
    }
}

//view booked tickets 
const viewBooking = async(req,res,next) => {
    try {
        const bookings = await Booking.find({
            user:req.user.id
        }).populate('flight')

        res.status(200).json({
            count: bookings.length, 
            bookings
        })
    } catch (error) {
        next(error)
    }
}




module.exports = {
    findUser,
    editUser, 
    viewBooking
}