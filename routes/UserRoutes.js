const express = require('express');
const router = express.Router();
const { protect } = require('../middlewares/authMiddleware')

const {
    findUser,
    editUser,
    viewBooking
} = require('../controllers/userController');

router.get('/profile', protect, findUser);
router.put('/edit', protect, editUser);

router.get('/booking', protect, viewBooking);

module.exports = router;