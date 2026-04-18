import { IOrderRepository } from "../../application/ports/IOrderRepository";
import { Order } from "../../core/entities/Order";

export class InMemoryOrderRepository implements IOrderRepository {
  private readonly orders: Map<string, Order> = new Map();

  async save(order: Order): Promise<void> {
    this.orders.set(order.id, order);
    console.log(`[Infrastructure] Order ${order.id} saved to memory.`);
  }

  async findById(id: string): Promise<Order | null> {
    return this.orders.get(id) || null;
  }
}
