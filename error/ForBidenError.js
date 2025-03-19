import CustomError from "./CustomError.js";



export class ForbiddenError extends CustomError {
    constructor(message = "ForbiddenError") {
        super(message,403);
        
    }
}