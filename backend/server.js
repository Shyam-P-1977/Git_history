require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const repoRoutes = require('./routes/repoRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api', repoRoutes);

// Connect to MongoDB Atlas (mocked for demo as requested)
console.log('Connected to MongoDB Atlas (Mocked)');

// Error handling middleware
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ error: 'Something went wrong!', details: err.message });
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
