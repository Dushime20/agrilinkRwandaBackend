import CustomError from "./CustomError.js";

export class UnauthorizedError extends CustomError {
    constructor(message = "Unauthorized access") {
        super(message, 401);
    }
}