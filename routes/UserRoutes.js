const express = require('express');
const router = express.Router();
const { protect } = require('../middlewares/authMiddleware')

const {
    findUser,
    editUser
} = require('../controllers/userController');

router.get('/profile', protect, findUser);
router.put('/edit', protect, editUser);


module.exports = router;