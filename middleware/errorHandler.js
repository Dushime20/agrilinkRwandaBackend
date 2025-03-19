/**
 * Global error handling middleware for Express applications.
 *
 * @param {Error} err - The error object to be handled.
 * @param {Object} req - The request object.
 * @param {Object} res - The response object.
 * @param {Function} next - The next middleware function in the stack.
 *
 * @returns {Object} - A JSON response containing the error details.
 *
 * @description This middleware function is responsible for handling errors
 * that occur during the execution of the application.
 * It extracts the error status code and message, defaults to 500 (Internal Server Error) if not provided.
 * If running in a development environment, the error stack trace is also included.
 */

const errorHandler = (err, req, res, next) => {
    const statusCode = err.statusCode || 500;
    const message = err.message || "Internal Server Error";

    res.status(statusCode).json({
        success: false,
        errorType: err.constructor.name, // Shows error class name (e.g., UnauthorizedError)
        status: statusCode,
        message: message,
        stack: process.env.NODE_ENV === 'development' ? err.stack : undefined
    });
};

export default errorHandler;
