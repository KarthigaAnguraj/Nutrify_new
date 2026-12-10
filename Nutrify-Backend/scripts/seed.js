// Run with:  npm run seed
// Creates an admin account and a few sample foods (safe to run many times).
require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const userModel = require('../models/userSchema');
const foodModel = require('../models/foodSchema');

const ADMIN = { name: 'Nutrify Admin', age: 30, email: 'admin@nutrify.com', password: 'Admin@12345', height: 170, weight: 65 };

// values are approximate, per 100 g
const f = (name, category, foodType, image, v) => ({
    name, category, foodType, image, servingSize: 100, servingUnit: 'g',
    calories: v[0], protein: v[1], carbs: v[2], fats: v[3], fiber: v[4], sugar: v[5],
    saturatedFat: v[6], cholesterol: v[7], sodium: v[8], potassium: v[9], vitaminC: v[10], calcium: v[11], iron: v[12]
});
const U = 'https://images.unsplash.com/';
const FOODS = [
    f('Apple', 'Fruits', 'Vegetarian', U + 'photo-1560806887-1e4cd0b6cbd6?w=700', [52, 0.3, 14, 0.2, 2.4, 10, 0, 0, 1, 107, 4.6, 6, 0.1]),
    f('Banana', 'Fruits', 'Vegetarian', U + 'photo-1571771894821-ce9b6c11b08e?w=700', [89, 1.1, 23, 0.3, 2.6, 12, 0.1, 0, 1, 358, 8.7, 5, 0.3]),
    f('Spinach', 'Vegetables', 'Vegetarian', U + 'photo-1576045057995-568f588f82fb?w=700', [23, 2.9, 3.6, 0.4, 2.2, 0.4, 0.1, 0, 79, 558, 28, 99, 2.7]),
    f('Brown Rice (cooked)', 'Grains', 'Vegetarian', U + 'photo-1536304993881-ff6e9eefa2a6?w=700', [112, 2.3, 23, 0.8, 1.8, 0.4, 0.2, 0, 5, 79, 0, 10, 0.5]),
    f('Idli', 'Indian Dishes', 'Vegetarian', U + 'photo-1589301760014-d929f3979dbc?w=700', [130, 4, 28, 0.4, 1.2, 0.6, 0.1, 0, 220, 90, 0, 15, 0.8]),
    f('Chicken Breast (cooked)', 'Protein', 'Non-Vegetarian', U + 'photo-1604503468506-a8da13d82791?w=700', [165, 31, 0, 3.6, 0, 0, 1, 85, 74, 256, 0, 15, 1]),
    f('Boiled Egg', 'Protein', 'Non-Vegetarian', U + 'photo-1582722872445-44dc5f7e3c8f?w=700', [155, 13, 1.1, 11, 0, 1.1, 3.3, 373, 124, 126, 0, 50, 1.2]),
    f('Milk (whole)', 'Dairy', 'Vegetarian', U + 'photo-1550583724-b2692b85b150?w=700', [61, 3.2, 4.8, 3.3, 0, 5, 1.9, 10, 43, 132, 0, 113, 0]),
    f('Almonds', 'Nuts', 'Vegetarian', U + 'photo-1508061253366-f7da158b6d46?w=700', [579, 21, 22, 50, 12.5, 4.4, 3.8, 0, 1, 733, 0, 269, 3.7])
];

(async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        if (!(await userModel.findOne({ email: ADMIN.email }))) {
            await userModel.create({ ...ADMIN, password: await bcrypt.hash(ADMIN.password, 10), role: 'admin' });
            console.log(`Admin created -> ${ADMIN.email} / ${ADMIN.password}`);
        } else {
            console.log('Admin already exists');
        }
        let added = 0;
        for (const food of FOODS) {
            if (!(await foodModel.findOne({ name: food.name }))) { await foodModel.create(food); added++; }
        }
        console.log(`Foods added: ${added}`);
    } catch (err) {
        console.error('Seed failed:', err.message);
        process.exitCode = 1;
    } finally {
        await mongoose.disconnect();
    }
})();
