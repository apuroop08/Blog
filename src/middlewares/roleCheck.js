module.exports = (role) => {
    return (req, res, next) => {
        if (req.user.role !== role) {
            const err = new Error("Access denied");
            err.statusCode = 403;
            return next(err);
        }
        next();
    };
};
