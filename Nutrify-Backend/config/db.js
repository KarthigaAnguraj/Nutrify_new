const mongoose = require('mongoose');

const connectDb = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('Connected to MongoDB');
    } catch (err) {
        console.error('Failed to connect with MongoDB:', err.message);
        console.error('Is MongoDB running and is MONGO_URI in .env correct?');
        process.exit(1);
    }
};

module.exports = connectDb;
