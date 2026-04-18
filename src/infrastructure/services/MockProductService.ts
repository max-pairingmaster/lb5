import { IProductService } from "../../application/ports/IProductService";
import { Product } from "../../core/entities/Product";

export class MockProductService implements IProductService {
  private readonly products: Map<string, Product> = new Map();

  constructor() {
    // Seed some products
    this.products.set("p1", new Product("p1", "Laptop", 1200, 10));
    this.products.set("p2", new Product("p2", "Mouse", 25, 50));
    this.products.set("p3", new Product("p3", "Keyboard", 75, 5));
  }

  async getProductById(id: string): Promise<Product | null> {
    return this.products.get(id) || null;
  }

  async updateStock(id: string, quantity: number): Promise<void> {
    const product = this.products.get(id);
    if (product) {
      product.stock -= quantity;
      console.log(
        `[Infrastructure] Stock updated for ${product.name}. Remaining: ${product.stock}`
      );
    }
  }
}
