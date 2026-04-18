import { Order, OrderItem } from "../../core/entities/Order";
import { IOrderRepository } from "../ports/IOrderRepository";
import { IProductService } from "../ports/IProductService";

export interface CreateOrderRequest {
  orderId: string;
  items: { productId: string; quantity: number }[];
}

export class CreateOrderUseCase {
  constructor(
    private readonly orderRepository: IOrderRepository,
    private readonly productService: IProductService
  ) {}

  async execute(request: CreateOrderRequest): Promise<Order> {
    const orderItems: OrderItem[] = [];

    for (const item of request.items) {
      const product = await this.productService.getProductById(item.productId);

      if (!product) {
        throw new Error(`Product ${item.productId} not found.`);
      }

      if (!product.hasStock(item.quantity)) {
        throw new Error(`Insufficient stock for product ${product.name}.`);
      }

      orderItems.push({
        productId: product.id,
        quantity: item.quantity,
        pricePerUnit: product.price,
      });
    }

    const order = Order.create(request.orderId, orderItems);

    // Update stock in product service (mock)
    for (const item of request.items) {
      await this.productService.updateStock(item.productId, item.quantity);
    }

    await this.orderRepository.save(order);

    return order;
  }
}
