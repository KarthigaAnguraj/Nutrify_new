const mongoose = require('mongoose');

// Local date as YYYY-MM-DD (same format the frontend date picker uses)
const todayISO = () => {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};

const trackSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'users',
        required: [true, 'UserId is mandatory']
    },
    foodId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'foods',
        required: [true, 'FoodId is mandatory']
    },
    date: {
        type: String,
        default: todayISO // evaluated for every new entry
    },
    quantity: {
        type: String,
        required: [true, 'Quantity is mandatory']
    }
}, { timestamps: true });

module.exports = mongoose.model('tracks', trackSchema);
