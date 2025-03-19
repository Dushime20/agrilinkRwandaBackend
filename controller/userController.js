import { BadRequestError } from "../error/BadREquestError.js";

import { NotFoundError } from "../error/NotFoundError.js";
import { UnauthorizedError } from "../error/UnauthorizedError.js";
import asyncWrapper from "../middleware/async.js";
import User from "../model/userModel.js";
import { signinValidation, signUpSchema } from "../utils/validation.js";
import bcrypt from 'bcrypt'
import jwt from "jsonwebtoken"



export const signUp = asyncWrapper(async(req,res,next)=>{
    const {password, confirmPassword} = req.body
    
    const { error } = signUpSchema.validate(req.body, { abortEarly: false });

    if (error) {
        return next(new BadRequestError(error.details.map(err => err.message).join(", ")));
    }
    if(password !== confirmPassword){
        return next(new BadRequestError('Password not match'));
    }

    const foundUser= await User.findOne({email: req.body.email});
    if(foundUser){
        return next(new BadRequestError("email already exist"))
    }

    const saltRounds = 10;

// Hash a password
const hashPassword = async (password) => {
    const salt = await bcrypt.genSalt(saltRounds);
    return await bcrypt.hash(password, salt);
};


const newUser = new User({
    username: req.body.username,
    email:req.body.email,
    address: req.body.address,
    phoneNumber:req.body.phoneNumber,
    password: await hashPassword(req.body.password),
    role:req.body.role

});

const savedUser = await newUser.save();
console.log("user is saved")
return res.status(201).json({
    savedUser:{
        username: savedUser.username,
        email: savedUser.email
    },
    message:"user created successifly",
})


})

export const signin = asyncWrapper(async (req, res, next) => {
    const { email, password } = req.body;
  
    // Validate input fields
    const { error } = signinValidation.validate(req.body, { abortEarly: false });
    if (error) {
      return next(new BadRequestError(error.details.map(err => err.message).join(", ")));
    }
  
    // Check if user exists
    const foundUser = await User.findOne({ email }); 
    if (!foundUser) {
      return next(new UnauthorizedError("Invalid email or password")); 
    }
  
    // Validate password
    const isPasswordMatch = await bcrypt.compare(password, foundUser.password);

    
    if (!isPasswordMatch) {
      return next(new UnauthorizedError("Invalid email or password")); // 🔹 Security Improvement
    }
  
    // Generate JWT Token (with expiration & secret from env)
    const token = jwt.sign(
      { id: foundUser.id, email: foundUser.email, role: foundUser.role },
      process.env.JWT_SECRET_KEY,
      { expiresIn: "7d" } 
    );
  
    // Send response
    return res.status(200).json({
      success: true,
      message: "User logged in successfully",
      token:token
    });
  
  });


  export const getAllUser = asyncWrapper(async(req,res,next)=>{
    
    const findUser = await User.find();
    if(findUser){
        return res.status(200).json({
            message: "user found successfully",
            size: findUser.length,
            findUser,
        })
    }

  })

  export const getUserById = asyncWrapper(async(req,res,next)=>{
    const findUser = await User.findById(req.params.id)
    if(!findUser){
        return next(new NotFoundError("user not found"))
    }

    return res.status(200).json({
        message:"user Found successfully",
        findUser,
    })
  })

export const updateUserProfile = asyncWrapper(async (req, res, next) => {
    const { id } = req.params;

    // Check if user exists
    const findUser = await UserModel.findById(id);
    if (!findUser) {
        return next(new NotFoundError("User not found!"));
    }

    // Update user profile
    const updatedUser = await UserModel.findByIdAndUpdate(id, req.body, {
        new: true, // Return the updated document
        runValidators: true, // Ensure the update follows schema validation
    });

    return res.status(200).json({
        user: updatedUser,
        message: "Successfully updated user profile",
    });
});


export const deleteUser = asyncWrapper(async (req, res, next) => {
    const { id } = req.params;

    // Check if user exists
    const findUser = await UserModel.findById(id);
    if (!findUser) {
        return next(new NotFoundError("User not found!"));
    }

    // Delete user
    const deletedUser = await UserModel.findByIdAndDelete(id);

    return res.status(200).json({
        user: deletedUser,
        message: "Successfully deleted user",
    });
});





