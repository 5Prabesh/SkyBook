
const jwt = require('jsonwebtoken');

const protect = (req,res,next) => {
    try {
        const authHeader = req.headers.authorization;

        if(!authHeader || !authHeader.startsWith('Bearer ')){
            return res.status(400).json({
                message:'Token is required'
            })
        }

        const token = authHeader.split(" ")[1];

        const decoded = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET);

        req.user = decoded;

        next();
    } catch (error) {
        res.status(403).json({
            message:'Token Invalid. Unauthorized'
        })
    }
}

module.exports = {protect}