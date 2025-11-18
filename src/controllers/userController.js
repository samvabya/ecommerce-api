import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import { createUserService, getUserByEmailService } from "../models/userModel.js";


const JWT_SECRET = process.env.JWT_SECRET || "sam-secret-01";
const JWT_EXPIRES_IN = "7d";

const handleResponse = (res, status, message, token = null, user = null) => {
    res.status(status).json({
        status: status,
        message: message,
        token: token,
        user: user
    });
};

export const registerUser = async (req, res, next) => {
    try {
        const { name, email, password } = req.body;
    
        if (!password || !email) {
          return res.status(400).json({ 
            message: "Email and Password are required" 
          });
        }

        const userExists = await getUserByEmailService(email);
        if (userExists) {
          handleResponse(res, 400, "User already exists with this email");
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await createUserService(name, email, hashedPassword);
    
        const token = jwt.sign(
          user,
          JWT_SECRET,
          { expiresIn: JWT_EXPIRES_IN }
        );
    
        handleResponse(res, 200, "User registered successfully", token, user);
      } catch (error) {
        next(error);
      }
}

export const loginUser = async (req, res, next) => {
    try {
        const { email, password } = req.body;
    
        const user = await getUserByEmailService(email);
    
        if (!user) {
          return handleResponse(res, 404, "User not found");
        }
    
        const isPasswordValid = await bcrypt.compare(password, user.password);
    
        if (!isPasswordValid) {
          return handleResponse(res, 401, "Invalid credentials");
        }
    
        const token = jwt.sign(
          user,
          JWT_SECRET,
          { expiresIn: JWT_EXPIRES_IN }
        );
    
        handleResponse(res, 200, "User logged in successfully", token, user);
      } catch (error) {
        next(error);
      }
}