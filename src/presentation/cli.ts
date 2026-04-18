import { CreateOrderUseCase } from "../application/use-cases/CreateOrderUseCase";
import { InMemoryOrderRepository } from "../infrastructure/repositories/InMemoryOrderRepository";
import { MockProductService } from "../infrastructure/services/MockProductService";

async function main() {
  console.log("--- E-commerce Order Creation System ---");

  // 1. Dependency Injection (Manual)
  const orderRepository = new InMemoryOrderRepository();
  const productService = new MockProductService();
  const createOrderUseCase = new CreateOrderUseCase(
    orderRepository,
    productService
  );

  try {
    // 2. Successful scenario
    console.log("\n[Presentation] Scenario 1: Creating a valid order...");
    const order1 = await createOrderUseCase.execute({
      orderId: "ord-001",
      items: [
        { productId: "p1", quantity: 1 }, // Laptop
        { productId: "p2", quantity: 2 }, // Mouse
      ],
    });

    console.log(`[Presentation] Order created successfully!`);
    console.log(`ID: ${order1.id}`);
    console.log(`Total: $${order1.calculateTotal()}`);
    console.log(`Status: ${order1.status}`);

    // 3. Failure scenario (Insufficient stock)
    console.log("\n[Presentation] Scenario 2: Creating an order with insufficient stock...");
    await createOrderUseCase.execute({
      orderId: "ord-002",
      items: [
        { productId: "p3", quantity: 10 }, // Keyboard (only 5 in stock)
      ],
    });
  } catch (error: any) {
    console.error(`[Presentation] Error: ${error.message}`);
  }

  try {
    // 4. Failure scenario (Product not found)
    console.log("\n[Presentation] Scenario 3: Creating an order with non-existent product...");
    await createOrderUseCase.execute({
      orderId: "ord-003",
      items: [
        { productId: "unknown", quantity: 1 },
      ],
    });
  } catch (error: any) {
    console.error(`[Presentation] Error: ${error.message}`);
  }
}

main().catch(console.error);
