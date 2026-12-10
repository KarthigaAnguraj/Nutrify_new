const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        trim: true,
        required: [true, 'Name is required'],
        minlength: [3, 'At least 3 characters needed in name']
    },
    age: {
        type: Number,
        required: [true, 'Age is required'],
        min: [16, 'Age should be at least 16']
    },
    email: {
        type: String,
        unique: true,
        lowercase: true,
        trim: true,
        required: [true, 'Please pass email id']
    },
    password: {
        type: String,
        required: [true, 'Password is required']
    },
    height: {
        type: Number,
        required: [true, 'Height field is mandatory']
    },
    weight: {
        type: Number,
        required: [true, 'Weight field is mandatory']
    },
    role: {
        type: String,
        enum: ['user', 'admin'],
        default: 'user'
    }
}, { timestamps: true });

module.exports = mongoose.model('users', userSchema);
