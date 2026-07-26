const mongoose = require('mongoose');
const User = require('../models/UserModel');
const Flight = require('../models/FlightModel')

const BookingSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    flight: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Flight',
        required: true
    },

    passengerName: {
        type: String
    },

    passengerPhone: {
        type: String
    },

    passengerPassport: {
        type: String
    },

    seatNumber: {
        type: String
    },

    totalPrice: {
        type: String
    },

    totalPrice: {
        type: Number
    },

    bookingReference: {
        type: String,
        unique: true
    },

    paymentStatus: {
        type: String,
        enum: ['Pending', 'Paid'],
        default: 'Pending'
    },

    bookingStatus: {
        type: String,
        enum: ['Booked by User', 'Cancelled by User'],
        default: 'Booked'
    }
}, { timestamps: true });


module.exports = mongoose.model("Booking", BookingSchema)