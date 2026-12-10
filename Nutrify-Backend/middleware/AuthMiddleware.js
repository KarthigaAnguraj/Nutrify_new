const jwt = require('jsonwebtoken');

const middleware = (req, res, next) => {
    const auth = req.headers.authorization;
    if (!auth) {
        return res.status(401).send({ message: 'Unauthorized user' });
    }
    const token = auth.split(' ')[1];
    if (!token) {
        return res.status(401).send({ message: 'Unauthorized user' });
    }
    jwt.verify(token, process.env.JWT_SECRET, (err, payload) => {
        if (err || !payload) {
            return res.status(401).send({ message: 'Invalid or expired token' });
        }
        req.user = payload;
        next();
    });
};

const adminMiddleware = (req, res, next) => {
    if (!req.user || req.user.role !== 'admin') {
        return res.status(403).send({ message: 'Only admins are allowed' });
    }
    next();
};

module.exports = { middleware, adminMiddleware };
