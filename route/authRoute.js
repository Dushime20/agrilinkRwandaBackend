import { Router } from "express";
import { signin, signUp } from "../controller/userController.js";

const authRoute = Router();
authRoute.post("/signup", signUp);
authRoute.post("/signin",signin)


export default authRoute;