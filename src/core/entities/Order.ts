export enum OrderStatus {
  PENDING = "PENDING",
  COMPLETED = "COMPLETED",
  CANCELLED = "CANCELLED",
}

export interface OrderItem {
  productId: string;
  quantity: number;
  pricePerUnit: number;
}

export class Order {
  private constructor(
    public readonly id: string,
    public readonly items: OrderItem[],
    public status: OrderStatus,
    public readonly createdAt: Date
  ) {}

  static create(id: string, items: OrderItem[]): Order {
    if (items.length === 0) {
      throw new Error("Order must have at least one item.");
    }
    return new Order(id, items, OrderStatus.PENDING, new Date());
  }

  calculateTotal(): number {
    return this.items.reduce(
      (total, item) => total + item.quantity * item.pricePerUnit,
      0
    );
  }

  complete(): void {
    if (this.status !== OrderStatus.PENDING) {
      throw new Error(`Cannot complete order in ${this.status} status.`);
    }
    this.status = OrderStatus.COMPLETED;
  }

  cancel(): void {
    if (this.status !== OrderStatus.PENDING) {
      throw new Error(`Cannot cancel order in ${this.status} status.`);
    }
    this.status = OrderStatus.CANCELLED;
  }
}
