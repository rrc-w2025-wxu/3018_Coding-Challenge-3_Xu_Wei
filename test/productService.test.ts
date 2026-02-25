import * as productService from "../src/api/v1/services/productService";
import * as firestoreRepo from "../src/api/v1/repositories/firestoreRepository";
import { ProductCreateInput } from "../src/interface_properties";

jest.mock("../src/api/v1/repositories/firestoreRepository");

describe("Product Service Tests", () => {
  const mockData: ProductCreateInput = {
    name: "Laptop",
    sku: "ABC1234",
    quantity: 10,
    price: 999.99,
    category: "electronics",
  };

  it("should create product", async () => {
    (firestoreRepo.createDocument as jest.Mock).mockResolvedValue({ id: "123", ...mockData });
    const result = await productService.createProduct(mockData);
    expect(result).toEqual({ id: "123", ...mockData });
  });

  it("should get product by ID - exists", async () => {
    (firestoreRepo.getDocumentById as jest.Mock).mockResolvedValue({ id: "123", ...mockData });
    const result = await productService.getProductById("123");
    expect(result).toEqual({ id: "123", ...mockData });
  });

  it("should get product by ID - not exists", async () => {
    (firestoreRepo.getDocumentById as jest.Mock).mockResolvedValue(null);
    const result = await productService.getProductById("999");
    expect(result).toBeNull();
  });

  it("should update product partially", async () => {
    const updatedData = { ...mockData, quantity: 20 };
    (firestoreRepo.updateDocument as jest.Mock).mockResolvedValue(updatedData);
    const result = await productService.updateProduct("123", { quantity: 20 });
    expect(result).toEqual(updatedData);
  });
});