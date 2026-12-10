const limiter = require('express-rate-limit');

// Only failed attempts are counted, so normal users are never blocked
const rateLimit = limiter.rateLimit({
    windowMs: 5 * 60 * 1000, // 5 mins
    limit: 20,
    skipSuccessfulRequests: true,
    standardHeaders: true,
    legacyHeaders: false,
    message: { message: 'Too many attempts. Please wait 5 minutes and try again.' }
});

module.exports = rateLimit;
