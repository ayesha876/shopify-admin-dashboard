export type ProductStatus = "active" | "draft" | "archived";

export interface Product {
  id: string;
  title: string;
  status: ProductStatus;
  price: number;
  inventory: number;
  vendor: string;
  createdAt: string;
}
