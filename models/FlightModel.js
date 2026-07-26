const mongoose = require('mongoose');

const FlightSchema = new mongoose.Schema({
    flightNumber: {
        type: String,
        required: true,
        unique: true
    },
    airlineName: {
        type: String,
        required: true
    },
    departureAirport: {
        type: String,
        required: true
    },
    arrivalAirport: {
        type: String,
        required: true
    },
    departure: {
        type: Date
    },
    departureTime: {
        type: String
    },
    arrivalTime: {
        type: String
    },
    duration: {
        type: String
    },
    price: {
        type: Number
    },
    totalSeats: {
        type: Number
    },
    availableSeats: {
        type: Number
    },

    status: {
    type: String,
    enum: ['Scheduled By Airlines', 'Cancelled by airlines', 'Completed'],
    default: 'Scheduled'
}

}, { timestamps: true });

module.exports = mongoose.model("Flight", FlightSchema)