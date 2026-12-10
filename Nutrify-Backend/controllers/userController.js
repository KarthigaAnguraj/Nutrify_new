const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const userModel = require('../models/userSchema');
const handleError = require('../utils/handleError');

const Register = async (req, res) => {
    const { name, age, email, password, height, weight } = req.body || {};
    try {
        if (!password || password.length < 8) {
            return res.status(400).send({ message: 'Min 8 characters are required in password' });
        }
        const hashed = await bcrypt.hash(password, 10);
        // role is never taken from the request: public sign-ups are always "user"
        await userModel.create({ name, age, email, password: hashed, height, weight, role: 'user' });
        res.status(201).send({ message: 'User Created Successfully' });
    } catch (err) {
        handleError(res, err, 'Registration failed');
    }
};

const Login = async (req, res) => {
    const { email, password } = req.body || {};
    try {
        if (!email || !password) {
            return res.status(400).send({ message: 'Email and password are required' });
        }
        const user = await userModel.findOne({ email: String(email).toLowerCase().trim() });
        if (!user) {
            return res.status(404).send({ message: 'User not found' });
        }
        const match = await bcrypt.compare(password, user.password);
        if (!match) {
            return res.status(401).send({ message: 'Incorrect password' });
        }
        const token = jwt.sign(
            { id: user._id, role: user.role, email: user.email, name: user.name },
            process.env.JWT_SECRET,
            { expiresIn: '7d' }
        );
        res.send({ message: 'User Login Success', Token: token });
    } catch (err) {
        handleError(res, err, 'Login failed');
    }
};

module.exports = { Login, Register };
