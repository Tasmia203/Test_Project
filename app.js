const express = require('express');
const mongoose = require('mongoose');
const path = require('path'); // For serving static files
const userRoutes = require('./routes/users'); // Import /users routes

const app = express();

// MongoDB Connection
mongoose.connect('mongodb://localhost:27017/project3')
    .then(() => console.log('Connected to MongoDB'))
    .catch(err => console.error('Could not connect to MongoDB', err));

// Middleware
app.use(express.json()); // For parsing JSON requests

// Serve Static Files
app.use(express.static(path.join(__dirname, 'public')));

// API Routes
app.use('/users', userRoutes);

// Start Server
const PORT = 7000; // Change the port if 7000 is already in use
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});

