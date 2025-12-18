const jwt = require("jsonwebtoken");

module.exports = (req, res, next) => {
    try {
        if (!req.cookies.token) {
            const err = new Error("Login required");
            err.statusCode = 401;
            throw err;
        }

        const data = jwt.verify(req.cookies.token, "shhhhh");
        req.user = data;
        next();
    } catch (err) {
        err.statusCode = 401;
        next(err);
    }
};
