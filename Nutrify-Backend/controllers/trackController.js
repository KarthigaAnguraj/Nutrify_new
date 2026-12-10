const trackModel = require('../models/trackSchema');
const handleError = require('../utils/handleError');

const AddFoodTrack = async (req, res) => {
    const { foodId, quantity, date } = req.body || {};
    try {
        const entry = { userId: req.user.id, foodId, quantity };
        if (date) entry.date = date; // YYYY-MM-DD
        await trackModel.create(entry);
        res.status(201).send({ message: 'Food item added to your track' });
    } catch (err) {
        handleError(res, err, 'Failed to add food to your track');
    }
};

// a user may only read their own diary (admins can read anyone's)
const canAccess = (req) => req.user.id === req.params.id || req.user.role === 'admin';

const MyTrack = async (req, res) => {
    if (!canAccess(req)) return res.status(403).send({ message: 'Not allowed' });
    try {
        const data = await trackModel.find({ userId: req.params.id }).populate('foodId').sort({ createdAt: -1 });
        res.status(200).send(data);
    } catch (err) {
        handleError(res, err);
    }
};

const MyTrackDate = async (req, res) => {
    if (!canAccess(req)) return res.status(403).send({ message: 'Not allowed' });
    try {
        const data = await trackModel
            .find({ userId: req.params.id, date: req.params.date }) // date = YYYY-MM-DD
            .populate('foodId')
            .sort({ createdAt: -1 });
        res.status(200).send(data);
    } catch (err) {
        handleError(res, err);
    }
};

module.exports = { AddFoodTrack, MyTrack, MyTrackDate };
