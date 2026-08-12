const User = require('../models/UserModel');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const { generateOTPHash } = require('../services/generateOTPHash');
const { generateOTP } = require('../utils/generateOTP.util');
const sendOTPMail = require('../services/mail.service');


//register feature 
const registerUser = async (req, res, next) => {
    try {
        const { name, email, password } = req.body;
        if (!name || !email || !password) {
            return res.status(400).json({
                message: 'Name, Email and Password are required'
            })
        }

        const checkUser = await User.findOne({ email })
        if (checkUser) {
            return res.status(400).json({
                message: 'User is already registered. Please login.'
            })
        }

        //password rules 
        if (password.length < 10) {
            return res.status(400).json({
                message: 'Password must be at least 10 characters'
            })
        }

        if (!/[@$%^]/.test(password)) {
            return res.status(400).json({
                message: 'Password should contain at least one special character'
            });
        }

        if (password.length > 20) {
            return res.status(400).json({
                message: 'Password length cannot exceed 20'
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);



        const user = await User.create({
            name,
            email,
            password: hashedPassword
        });

        res.status(201).json({
            message: 'User registered successfully',
            user: {
                name: user.name,
                email: user.email,
                role: user.role
            }
        })
    } catch (error) {
        next(error);
    }
}

//login feature 
const loginUser = async (req, res, next) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                message: 'Email and password are required'
            })
        }

        const user = await User.findOne({ email });

        if (!user) {
            return res.status(400).json({
                message: 'Email is not registered'
            })
        }

        if (user.userBlock === true) {
            return res.status(400).json({
                message: 'User is blocked'
            })
        }

        const comparePassword = await bcrypt.compare(password, user.password);

        if (!comparePassword) {
            return res.status(400).json({
                message: 'Invalid credentials'
            })
        }

        const accessToken = jwt.sign(
            {
                id: user._id,
                role: user.role
            },
            process.env.ACCESS_TOKEN_SECRET,
            { expiresIn: '15m' }
        );

        const refreshToken = jwt.sign(
            { id: user._id },
            process.env.REFRESH_TOKEN_SECRET,
            {
                expiresIn: '7d'
            }
        );

        user.refreshToken = refreshToken;
        await user.save();

        res.cookie('refreshToken', refreshToken, {
            sameSite: 'strict',
            secure: false,
            httpOnly: true,
            maxAge: 7 * 24 * 60 * 60 * 1000
        })

        res.status(200).json({
            message: 'User logged in successfully',
            accessToken,

            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        })
    } catch (error) {
        next(error);
    }
}

const refreshToken = async (req, res, next) => {
    try {
        const oldRefreshToken = req.cookies.refreshToken;

        if (!oldRefreshToken) {
            return res.status(400).json({
                message: 'Refresh Token required'
            })
        }

        const user = await User.findOne({ refreshToken: oldRefreshToken });

        if (!user) {
            return res.status(403).json({
                message: 'Invalid refresh token'
            })
        }

        if (user.userBlock) {
            return res.status(403).json({
                message: 'User is blocked'
            })
        }

        const decoded = jwt.verify(oldRefreshToken, process.env.REFRESH_TOKEN_SECRET);

        const accessToken = jwt.sign(
            {
                id: decoded.id,
                role: user.role
            },
            process.env.ACCESS_TOKEN_SECRET,
            {
                expiresIn: '15m'
            }
        )

        const newRefreshToken = jwt.sign(
            {
                id: user._id
            },
            process.env.REFRESH_TOKEN_SECRET,
            {
                expiresIn: '7d'
            }
        );

        user.refreshToken = newRefreshToken;
        await user.save();

        res.cookie('refreshToken', newRefreshToken, {
            httpOnly: true,
            sameSite: 'strict',
            secure: false,
            maxAge: 7 * 24 * 60 * 60 * 1000
        })

        res.status(200).json({
            accessToken
        })
    } catch (error) {
        next(error)
    }
}

const logoutUser = async (req, res, next) => {
    try {
        const refreshToken = req.cookies.refreshToken;

        if (refreshToken) {
            const user = await User.findOne({ refreshToken });

            if (user) {
                user.refreshToken = null;
                await user.save()
            }
        }

        res.clearCookie('refreshToken');

        res.status(200).json({
            message: 'Logged out successfully'
        })
    } catch (error) {
        next(error)
    }
}

//send otp email 
const forgetPassword = async (req, res, next) => {
    try {
        const { email } = req.body;

        if (!email) {
            return res.status(400).json({
                message: 'Email is required'
            })
        }
        const user = await User.findOne({ email });

        if (!user) {
            return res.status(404).json({
                message: 'Otp will be sent if email is registered'
            })
        }

        //generate otp
        const otp = generateOTP();

        //hash otp 
        const hashedOTP = generateOTPHash(otp);

        user.passwordResetOTP = hashedOTP;
        user.passwordResetOTPExpiry = Date.now() + 10 * 60 * 1000;

        await user.save();

        sendOTPMail(user.email, otp);

        res.status(200).json({
            message: 'OTP send successfully'
        });




    } catch (error) {
        next(error)
    }
}

//change password 
const changePassword = async (req, res, next) => {
    try {
        const {
            otp, email, newPassword
        } = req.body;

        if (!otp || !email || !newPassword) {
            return res.status(400).json({
                message: 'OTP, Email and newPassword is required'
            })
        }

        const user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({
                message: 'OTP will be send if the email is registered'
            })
        }

        //verify otp exists or not 
        if (!user.passwordResetOTP || !user.passwordResetOTPExpiry) {
            return res.status(400).json({
                message: 'Please request new otp'
            })
        }

        //check expiry of otp 
        if (user.passwordResetOTPExpiry < Date.now()) {
            user.passwordResetOTP = null;
            user.passwordResetOTPExpiry = null;
            await user.save();

            return res.status(400).json({
                message: 'OTP is expired'
            })
        }

        const hashedOTP = generateOTPHash(otp);

        //check if otp is correct
        if (hashedOTP !== user.passwordResetOTP) {
            return res.status(400).json({
                message: 'Invalid otp'
            })
        }

        const updatedPassword = await bcrypt.hash(newPassword, 10);

        user.password = updatedPassword;

        user.passwordResetOTP = null;
        user.passwordResetOTPExpiry = null;
        user.refreshToken = null;

        await user.save();
        res.clearCookie('refreshToken');

        res.status(200).json({
            message: 'Password updated successfully'
        })

    } catch (error) {
        next(error)
    }
}

module.exports = {
    registerUser,
    loginUser,
    refreshToken,
    logoutUser,
    forgetPassword,
    changePassword
}