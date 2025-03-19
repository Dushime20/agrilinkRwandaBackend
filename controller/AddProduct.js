import { BadRequestError } from "../error/BadREquestError.js";
import asyncWrapper from "../middleware/async.js";

import { v2 as cloudinary } from "cloudinary";
import Product from "../model/ProductModel.js";
import { productSchema } from "../utils/validation.js";
import { NotFoundError } from "../error/NotFoundError.js";

export const addProduct = asyncWrapper(async (req, res, next) => {
  
    // Extract seller ID from the authenticated user in the token
    const sellerId = req.user.id; // Ensure authentication middleware sets `req.user`

    const { name, description, price, category, stock, location } = req.body;

        const { error } = productSchema.validate(req.body, { abortEarly: false });
    
        if (error) {
            return next(new BadRequestError(error.details.map(err => err.message).join(", ")));
        }
    

    // Check if an image was uploaded
    let imageUrl = "";
    let publicId = "";
    
    if (req.file) {
      const result = await cloudinary.uploader.upload(req.file.path);
      imageUrl = result.secure_url;
      publicId = result.public_id;
    }

    // Create a new product
    const newProduct = await Product.create({
      name,
      description,
      price,
      category,
      stock,
      location,
      seller: sellerId, // Set seller from token
      images: imageUrl ? [{ url: imageUrl, public_id: publicId }] : [],
    });

    res.status(201).json({
      success: true,
      message: "Product added successfully",
      product: newProduct,
    });
 
});


export const getAllProducts = asyncWrapper(async (req, res, next) => {
    const products = await Product.find(); // Fetch all products from the database

    res.status(200).json({
        success: true,
        count: products.length,
        products,
    });
});

export const getProductById = asyncWrapper(async (req, res, next) => {
    const { id } = req.params; // Get product ID from request params

    const product = await Product.findById(id);
    
    if (!product) {
        return next(new NotFoundError("Product not found"));
    }

    res.status(200).json({
        success: true,
        product,
    });
});

export const filterProductByNameAndPriceAndCategory = asyncWrapper(async (req, res, next) => {
    const { name, price, category } = req.query; // Extract filters from query params

    let filter = {};

    if (name) {
        filter.name = { $regex: name, $options: "i" }; // Case-insensitive search
    }

    if (price) {
        filter.price = Number(price); // Exact price match
    }

    if (category) {
        filter.category = category;
    }

    const products = await Product.find(filter);

    res.status(200).json({
        success: true,
        message:"product is filtered successfully",
        count: products.length,
        products,
    });
});
