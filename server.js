const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

const studentRoutes = require('./routes/studentRoutes');
const authRoutes = require('./routes/authRoutes');

dotenv.config();

const app = express();
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const xss = require('xss');

app.use(helmet());

app.use(rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 100,
    message: 'Too many requests. Please try again later.'
}));

app.use((req, res, next) => {
    if (req.body && typeof req.body === 'object') {
        const sanitize = (value) => {
            if (typeof value === 'string') return xss(value);
            if (Array.isArray(value)) return value.map(sanitize);
            if (value && typeof value === 'object') {
                Object.keys(value).forEach(key => {
                    value[key] = sanitize(value[key]);
                });
            }
            return value;
        };

        req.body = sanitize(req.body);
    }
    next();
});
// Middleware
app.use(cors());
app.use(express.json());
app.use('/api/students', studentRoutes);
app.use('/api/auth', authRoutes);
// Home route
app.get('/', (req, res) => {
    res.send('Welcome to Student Management API');
});

// Health check
app.get('/health', (req, res) => {
    res.status(200).json({
        status: 'ok',
        message: 'Server is running successfully'
    });
});

// Error handling middleware
app.use((err, req, res, next) => {
    console.error(err.stack);

    res.status(500).json({
        success: false,
        message: 'Internal Server Error'
    });
});

// Server port
const PORT = process.env.PORT || 3001;
const mongoose = require('mongoose');

mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('MongoDB Connected Successfully'))
    .catch(error => console.log('MongoDB Error:', error.message));
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});