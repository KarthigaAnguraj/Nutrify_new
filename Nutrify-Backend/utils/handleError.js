// Turns mongoose / mongo errors into friendly HTTP responses
const handleError = (res, err, fallback = 'Server failed to load') => {
    if (err && err.name === 'ValidationError') {
        const msg = Object.values(err.errors).map((e) => e.message).join(', ');
        return res.status(400).send({ message: msg });
    }
    if (err && err.code === 11000) {
        return res.status(409).send({ message: 'Email already registered' });
    }
    if (err && err.name === 'CastError') {
        return res.status(400).send({ message: `Invalid value for ${err.path}` });
    }
    console.error(err);
    return res.status(500).send({ message: fallback });
};

module.exports = handleError;
