const express = require('express');
const helmet = require('helmet');
const cors = require('cors');

const userRoutes = require('./routes/userRoutes');
const trackRoutes = require('./routes/trackRoutes');
const foodRoutes = require('./routes/foodRoutes');

const app = express();

app.use(express.json());
app.use(helmet());
app.use(cors({ origin: process.env.CLIENT_ORIGIN ? process.env.CLIENT_ORIGIN.split(',') : true }));

app.get('/api/health', (req, res) => res.send({ status: 'ok' }));

app.use('/api/users', userRoutes);
app.use('/api/tracks', trackRoutes);
app.use('/api/foods', foodRoutes);

// 404 for unknown routes
app.use((req, res) => res.status(404).send({ message: 'Route not found' }));

// Central error handler (also catches bad JSON bodies)
app.use((err, req, res, next) => {
    console.error(err);
    if (err.type === 'entity.parse.failed') {
        return res.status(400).send({ message: 'Invalid JSON body' });
    }
    res.status(500).send({ message: 'Server error' });
});

module.exports = app;
