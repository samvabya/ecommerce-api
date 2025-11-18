import pool from "../config/db.js";

export const getAllProductsService = async () => {
    const result = await pool.query("SELECT * FROM products");
    return result.rows;
};

export const getProductByIdService = async (id) => {
    const result = await pool.query("SELECT * FROM products WHERE id = $1", [id]);
    return result.rows[0];
};

export const createProductService = async (name, description, price, category, image) => {
    const result = await pool.query("INSERT INTO products (name, description, price, category, image) VALUES ($1, $2, $3, $4, $5) RETURNING *", [name, description, price, category, image]);
    return result.rows[0];
};

export const updateProductService = async (id, name, description, price, category, image) => {
    const result = await pool.query("UPDATE products SET name = $1, description = $2, price = $3, category = $4, image = $5 WHERE id = $6 RETURNING *", [name, description, price, category, image, id]);
    return result.rows[0];
};

export const deleteProductService = async (id) => {
    const result = await pool.query("DELETE FROM products WHERE id = $1 RETURNING *", [id]);
    return result.rows[0];
};