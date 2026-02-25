import { createProductSchema } from "../src/api/v1/validation/productValidation";

describe("Product Validation Tests", () => {
  it("should pass with valid product data", () => {
    const data = {
      name: "Laptop",
      sku: "ABC1234",
      quantity: 10,
      price: 999.99,
      category: "electronics",
    };

    const { error } = createProductSchema.validate(data);
    expect(error).toBeUndefined();
  });

  it("should fail with invalid SKU", () => {
    const data = {
      name: "Laptop",
      sku: "abc1234", // 小写
      quantity: 10,
      price: 999.99,
      category: "electronics",
    };

    const { error } = createProductSchema.validate(data);
    expect(error).toBeDefined();
  });

  it("should fail with negative quantity", () => {
    const data = {
      name: "Laptop",
      sku: "ABC1234",
      quantity: -5,
      price: 999.99,
      category: "electronics",
    };

    const { error } = createProductSchema.validate(data);
    expect(error).toBeDefined();
  });

  it("should fail with invalid category", () => {
    const data = {
      name: "Laptop",
      sku: "ABC1234",
      quantity: 5,
      price: 999.99,
      category: "vehicles", // 不在 enum 里
    };

    const { error } = createProductSchema.validate(data);
    expect(error).toBeDefined();
  });
});