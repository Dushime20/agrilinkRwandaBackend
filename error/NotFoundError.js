import CustomError from "./CustomError.js";
export class NotFoundError extends CustomError {
    constructor(message = "Not found error") {
        super(message,404);
       
    }
}