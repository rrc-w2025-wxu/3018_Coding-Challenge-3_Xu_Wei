import { Request, Response } from "express";
import {
  healthCheck,
  listProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
} from "../services/productService";
import { HTTP_STATUS } from "../../../constants/httpConstants";

// ----------------------
// GET /api/v1/health
// ----------------------
export const healthController = async (req: Request, res: Response) => {
  const result = await healthCheck();
  res.status(HTTP_STATUS.OK).json(result);
};

// ----------------------
// GET /api/v1/products
// ----------------------
export const listProductsController = async (req: Request, res: Response) => {
  const products = await listProducts();
  res.status(HTTP_STATUS.OK).json(products);
};

// ----------------------
// GET /api/v1/products/:id
// ----------------------
export const getProductByIdController = async (req: Request, res: Response) => {
  const { id } = req.params;
  const product = await getProductById(id);
  if (!product) {
    return res.status(HTTP_STATUS.NOT_FOUND).json({ error: "Product not found" });
  }
  res.status(HTTP_STATUS.OK).json(product);
};

// ----------------------
// POST /api/v1/products
// ----------------------
export const createProductController = async (req: Request, res: Response) => {
  const data = req.body;
  const newProduct = await createProduct(data);
  res.status(HTTP_STATUS.CREATED).json(newProduct);
};

// ----------------------
// PUT /api/v1/products/:id
// ----------------------
export const updateProductController = async (req: Request, res: Response) => {
  const { id } = req.params;
  const data = req.body;

  try {
    const updatedProduct = await updateProduct(id, data);
    res.status(HTTP_STATUS.OK).json(updatedProduct);
  } catch (err) {
    res.status(HTTP_STATUS.BAD_REQUEST).json({ error: "Failed to update product" });
  }
};

// ----------------------
// DELETE /api/v1/products/:id
// ----------------------
export const deleteProductController = async (req: Request, res: Response) => {
  const { id } = req.params;

  try {
    await deleteProduct(id);
    res.status(HTTP_STATUS.NO_CONTENT).send();
  } catch (err) {
    res.status(HTTP_STATUS.NOT_FOUND).json({ error: "Product not found" });
  }
};