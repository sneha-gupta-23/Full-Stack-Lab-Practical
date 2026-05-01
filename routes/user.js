const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const User = require('../models/User');

// GET PROFILE
router.get('/profile', auth, async (req, res) => {
    try {
        const user = await User.findById(req.user.id).select('-password');
        res.json(user);
    } catch (err) {
        res.status(500).json(err.message);
    }
});

// LOGOUT (client-side token remove basically)
router.post('/logout', (req, res) => {
    res.json("Logged out");
});

module.exports = router;