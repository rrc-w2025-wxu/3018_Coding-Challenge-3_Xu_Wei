import express, { Router } from "express";
import { validateRequest } from "../middleware/validateRequest";
import * as productController from "../controllers/productController";
import { productSchemas } from "../validation/productValidation";

const router: Router = express.Router();

// ----------------------
// Health check
// GET /api/v1/health
// ----------------------
router.get("/health", productController.healthController);

// ----------------------
// List all products
// GET /api/v1/products
// ----------------------
router.get(
  "/products",
  validateRequest(productSchemas.list), // list 可以不传 schema 也行
  productController.listProductsController
);

// ----------------------
// Get single product
// GET /api/v1/products/:id
// ----------------------
router.get(
  "/products/:id",
  validateRequest(productSchemas.getId),
  productController.getProductByIdController
);

// ----------------------
// Create new product
// POST /api/v1/products
// ----------------------
router.post(
  "/products",
  validateRequest(productSchemas.create),
  productController.createProductController
);

// ----------------------
// Update existing product
// PUT /api/v1/products/:id
// ----------------------
router.put(
  "/products/:id",
  validateRequest(productSchemas.update),
  productController.updateProductController
);

// ----------------------
// Delete product
// DELETE /api/v1/products/:id
// ----------------------
router.delete(
  "/products/:id",
  validateRequest(productSchemas.delete),
  productController.deleteProductController
);

export default router;