const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    },
    role: {
        type: String,
        enum: ['user', 'admin'],
        default: 'user'
    },
    refreshToken: {
        type: String,
        default: null
    },
    userBlock: {
        type: Boolean,
        default: false
    },
    passwordResetOTP: {
        type: String,
        default: null
    },
    passwordResetOTPExpiry: {
        type: Date,
        default: null
    },


    //user information 
    phoneNumber: {
        type: String
    },
    dateofbirth: {
        type: String
    },
    Gender: {
        type: String,
        enum: ['Male', 'Female', 'Other']
    },
    Nationality: {
        type: String
    },
    Address: {
        type: String
    },
    passportNumber: {
        type: String
    }
});

module.exports = mongoose.model("User", UserSchema)