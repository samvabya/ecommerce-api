import { createProductService, deleteProductService, getAllProductsService, getProductByIdService, updateProductService } from "../models/productModel.js";

const handleResponse = (res, status, message, data = null) => {
    res.status(status).json({
        status: status,
        message: message,
        data: data
    });
};

export const createProduct = async (req, res, next) => {
    try {
        const { name, description, price, category, image } = req.body;
        const product = await createProductService(name, description, price, category, image);
        handleResponse(res, 201, "Product created successfully", product);
    } catch (error) {
        next(error);
    }
};

export const getAllProducts = async (req, res, next) => {
    try {
        const products = await getAllProductsService();
        handleResponse(res, 200, "Products retrieved successfully", products);
    } catch (error) {
        next(error);
    }
};

export const getProductById = async (req, res, next) => {
    try {
        const { id } = req.params;
        const product = await getProductByIdService(id);
        if(!product) {
            return handleResponse(res, 404, "Product not found");
        }
        handleResponse(res, 200, "Product retrieved successfully", product);
    } catch (error) {
        next(error);
    }
}

export const updateProduct = async (req, res, next) => {
    try {
        const { id } = req.params;
        const { name, description, price, category, image } = req.body;
        const product = await updateProductService(id, name, description, price, category, image);
        if(!product) {
            return handleResponse(res, 404, "Product not found");
        }
        handleResponse(res, 200, "Product updated successfully", product);
    } catch (error) {
        next(error);
    }
}

export const deleteProduct = async (req, res, next) => {
    try {
        const { id } = req.params;
        const product = await deleteProductService(id);
        if(!product) {
            return handleResponse(res, 404, "Product not found");
        }
        handleResponse(res, 200, "Product deleted successfully", product);
    } catch (error) {
        next(error);
    }
}