import { Product } from "../../core/entities/Product";

export interface IProductService {
  getProductById(id: string): Promise<Product | null>;
  updateStock(id: string, quantity: number): Promise<void>;
}
