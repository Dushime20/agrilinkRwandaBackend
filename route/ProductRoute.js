import { Router } from "express";

import { addProduct, filterProductByNameAndPriceAndCategory, getAllProducts, getProductById } from "../controller/AddProduct.js";
import { authenticateToken } from "../middleware/authenticationToken.js";
import upload from "../cloudinary/multerConfig.js";

const productRoute = Router();
productRoute.post("/add", authenticateToken,upload.single('images'),addProduct);
productRoute.get("/getAllProduct", getAllProducts);
productRoute.get("/getProductById/:id", getProductById);
productRoute.get("/filterProduct", filterProductByNameAndPriceAndCategory);
export default productRoute;