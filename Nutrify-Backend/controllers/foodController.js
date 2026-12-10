const foodModel = require('../models/foodSchema');
const handleError = require('../utils/handleError');

const escapeRegex = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const foods = async (req, res) => {
    try {
        const data = await foodModel.find().sort({ name: 1 });
        res.send(data);
    } catch (err) {
        handleError(res, err);
    }
};

const search = async (req, res) => {
    try {
        const data = await foodModel.find({
            name: { $regex: escapeRegex(req.params.name), $options: 'i' }
        });
        res.status(200).send(data);
    } catch (err) {
        handleError(res, err);
    }
};

const AddNewFood = async (req, res) => {
    try {
        const data = await foodModel.create(req.body);
        res.status(201).send({ message: 'Food item added to the library', data });
    } catch (err) {
        handleError(res, err, 'Failed to add food item');
    }
};

module.exports = { foods, search, AddNewFood };
