const mongoose = require('mongoose');
const User = require('./models/User'); // Import the User model

// MongoDB Connection
mongoose.connect('mongodb://localhost:27017/project3')
    .then(() => console.log('Connected to MongoDB'))
    .catch(err => console.error('Could not connect to MongoDB', err));

// Sample user data
const seedUsers = [
    { name: 'Mary', gender: 'female' },
    { name: 'Linda', gender: 'female' },
    { name: 'Fred', gender: 'male' },
    { name: 'Joe', gender: 'male' },
    { name: 'Jane', gender: 'female' },
    { name: 'Nick', gender: 'male' }
];

// Insert sample data
User.insertMany(seedUsers)
    .then(() => {
        console.log('Users added successfully');
        mongoose.connection.close(); // Close connection after insertion
    })
    .catch(err => console.error(err));
