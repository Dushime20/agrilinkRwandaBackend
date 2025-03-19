import { Router } from "express";
import authRoute from "./authRoute.js";
import productRoute from "./ProductRoute.js";


const route = Router();
route.use("/user",authRoute);
route.use("/product",productRoute)
export default route;