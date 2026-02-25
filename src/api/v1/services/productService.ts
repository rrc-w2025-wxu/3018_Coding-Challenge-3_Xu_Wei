import { ProductCreateInput, ProductUpdateInput } from "../../../interface_properties";
import {
  createDocument,
  getAllDocuments,
  getDocumentById,
  updateDocument,
  deleteDocument,
} from "../repositories/firestoreRepository";

// Firestore
const COLLECTION_NAME = "products";

// ----------------------
// Health check
// ----------------------
export const healthCheck = async (): Promise<{ status: string }> => {
  return { status: "OK" };
};

// ----------------------
// List all products
// ----------------------
export const listProducts = async (): Promise<(ProductCreateInput & { id: string })[]> => {
  return getAllDocuments<ProductCreateInput>(COLLECTION_NAME);
};

// ----------------------
// Get product by ID
// ----------------------
export const getProductById = async (id: string): Promise<(ProductCreateInput & { id: string }) | null> => {
  return getDocumentById<ProductCreateInput>(COLLECTION_NAME, id);
};

// ----------------------
// Create new product
// ----------------------
export const createProduct = async (data: ProductCreateInput): Promise<ProductCreateInput & { id: string }> => {
  return createDocument<ProductCreateInput>(COLLECTION_NAME, data);
};

// ----------------------
// Update existing product
// ----------------------
export const updateProduct = async (
  id: string,
  data: Partial<ProductUpdateInput>
): Promise<ProductUpdateInput & { id: string }> => {
  return updateDocument<ProductUpdateInput>(COLLECTION_NAME, id, data);
};

// ----------------------
// Delete product
// ----------------------
export const deleteProduct = async (id: string): Promise<void> => {
  return deleteDocument(COLLECTION_NAME, id);
};