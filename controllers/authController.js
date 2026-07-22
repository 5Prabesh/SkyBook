const User = require('../models/UserModel');
const jwt = require('jsonwebtoken');
const brcypt = require('bcryptjs');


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

        const hashedPassword = await brcypt.hash(password, 10);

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

        if (!email, !password) {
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

        const comparePassword = await brcypt.compare(password, user.password);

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
                role: uer.role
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

//edit user profile 
const editUser = async (req, res, next) => {
    try {
        const { name, email } = req.body;

        const updatedUser = await User.findByIdAndUpdate(
            req.user.id,
            {
                name, email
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

module.exports = {
    registerUser,
    loginUser,
    refreshToken,
    logoutUser
}