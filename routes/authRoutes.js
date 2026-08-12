const express = require('express');
const router = express.Router();
const {
    registerUser, 
    loginUser,
    refreshToken,
    logoutUser,
    changePassword, 
    forgetPassword
} = require('../controllers/authController');

router.post('/register', registerUser);
router.post('/login', loginUser);
router.post('/refresh-token', refreshToken);
router.post('/logout', logoutUser);
router.post('/forget-password',forgetPassword);
router.post('/change-password',changePassword);

module.exports = router;