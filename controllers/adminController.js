// block user feature 
const User = require('../models/UserModel')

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


module.exports = { blockUser, unBlockUser };
