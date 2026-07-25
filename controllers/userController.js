const User = require('../models/UserModel');
const Booking = require('../models/BookingModel')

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
const booking = async(req,res,next) => {
    try {
        const bookings = await Booking.find({
            user:req.user.id
        }).populate('flight')
    } catch (error) {
        next(error)
    }
}

module.exports = {
    findUser,
    editUser, 
    booking
}