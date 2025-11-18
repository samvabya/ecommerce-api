import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import pool from "./config/db.js";
import errorHandler from "./middleware/errorHandler.js";
import productRoutes from "./routes/productRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import createProductsTable from "./data/createProductsTable.js";
import createUsersTable from "./data/createUsersTable.js";

dotenv.config();

const app = express();
const port = process.env.PORT || 3001;

// Middlewares
app.use(cors());
app.use(express.json());

// Routes
app.use("/api", productRoutes);
app.use("/api/auth", userRoutes);

// Error handler middleware
app.use(errorHandler);

// Create table if not exists
createProductsTable();
createUsersTable();

// Database connection test
app.get("/test", async (req, res)=>{
    const result = await pool.query("SELECT current_database()");
    res.send(`Database is ${result.rows[0].current_database}`);
});

// Server
app.listen(port, ()=>{
    console.log(`Server is running on port:${port}`);
});