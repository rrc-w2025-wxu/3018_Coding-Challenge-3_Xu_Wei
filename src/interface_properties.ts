export interface Product {
  id: string;
  name: string;
  sku: string;
  quantity: number;
  price: number;
  category: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface HealthCheckResponse {
    status: string;
    uptime: number;
    timestamp: string;
    version: string;
}

export interface ProductCreateInput {
  name: string;
  sku: string;
  quantity: number;
  price: number;
  category: "electronics" | "clothing" | "food" | "tools" | "other";
}

export interface ProductUpdateInput {
  name?: string;
  quantity?: number;
  price?: number;
  category?: "electronics" | "clothing" | "food" | "tools" | "other";
}