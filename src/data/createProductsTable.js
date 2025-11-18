import pool from "../config/db.js";

const createProductsTable = async () => {
  try {
    await pool.query(`
            CREATE TABLE IF NOT EXISTS products (
              id SERIAL PRIMARY KEY,
              name VARCHAR(255) NOT NULL,
              description TEXT,
              price DECIMAL(10,2) NOT NULL,
              category VARCHAR(255),
              image VARCHAR(255),
              created_at TIMESTAMP DEFAULT NOW()
            )
        `);
    console.log("Products table created successfully");
  } catch (error) {
    console.error("Error creating products table:", error);
  }
};

export default createProductsTable;