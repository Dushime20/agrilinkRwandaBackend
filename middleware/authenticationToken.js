import jwt from 'jsonwebtoken';
import { UnauthorizedError } from '../error/UnauthorizedError.js';
import { ForbiddenError } from '../error/ForBidenError.js';


 

export const authenticateToken = (req, res, next) => {
    const token = req.header('Authorization')?.replace('Bearer ', '').trim();
    if (!token) {
        return next(new UnauthorizedError('No token provided'));
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY);
        req.user = decoded;
        next();
    } catch (error) {
        if (error.name === "TokenExpiredError") {
            return next(new UnauthorizedError('Token expired'));
        }
        next(new UnauthorizedError('Invalid token'));
    }
};

export const authorize = (...roles) => {
    return (req, res, next) => {
        if (!roles.includes(req.user.role)) {
            return next(new ForbiddenError('You do not have permission to perform this action'));
        }
        next();
    };
};
