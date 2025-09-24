const express = require('express');
const router = express.Router();
const User = require('../models/User'); // Import User model

// GET /users - Fetch all users
router.get('/', async (req, res) => {
    try {
        const users = await User.find({}); // Fetch all users
        res.json(users); // Return users as JSON
    } catch (err) {
        res.status(500).json({ message: 'Server Error', error: err.message });
    }
});

module.exports = router;

