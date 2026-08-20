
const jwt = require('jsonwebtoken');
const User = require('../models/UserModel')

const accessTokenSecret = process.env.JWT_SECRET;

const protect = async (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return res.status(400).json({
                message: 'Token is required'
            })
        }

        const token = authHeader.split(" ")[1];

    const decoded = jwt.verify(token, accessTokenSecret);

        const user = await User.findById(decoded.id).select('-password');

        if(!user){
            return res.status(404).json({
                message:'User does not exists'
            })
        }

        if(user.userBlock){
            return res.status(403).json({
                message:'User is blocked'
            })
        }
        req.user = decoded;

        next();
    } catch (error) {
        res.status(403).json({
            message: 'Token Invalid. Unauthorized'
        })
    }
}

module.exports = { protect }