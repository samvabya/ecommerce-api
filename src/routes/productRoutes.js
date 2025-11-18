import express from "express";
import { createProduct, deleteProduct, getAllProducts, getProductById, updateProduct } from "../controllers/productController.js";
import verifyTokenAdmin from "../middleware/adminMiddleware.js";

const router = express.Router();

router.get("/products", getAllProducts);
router.post("/products", verifyTokenAdmin, createProduct);
router.get("/products/:id", getProductById);
router.put("/products/:id", verifyTokenAdmin, updateProduct);
router.delete("/products/:id", verifyTokenAdmin, deleteProduct);

export default router;