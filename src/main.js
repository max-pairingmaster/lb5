import { ReservationUseCase } from "./application/ReservationUseCase.js";
import { InMemoryReservationRepository } from "./infrastructure/InMemoryReservationRepository.js";
async function runTests() {
    const repository = new InMemoryReservationRepository();
    const reservationUseCase = new ReservationUseCase(repository);
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    tomorrow.setHours(19, 0, 0, 0);
    console.log("--- Starting Test Scenarios ---");
    // Success scenario
    try {
        console.log(`[TEST 1] Scenario: Successful reservation for table 5 on ${tomorrow.toISOString()}`);
        const reservation1 = await reservationUseCase.execute("res-001", 5, "John Doe", tomorrow);
        console.log(`[SUCCESS] Reservation created: ID ${reservation1.id}`);
    }
    catch (error) {
        console.error(`[FAILURE] Unexpected error: ${error.message}`);
    }
    // Failed scenario (Double-booking)
    try {
        console.log(`[TEST 2] Scenario: Attempt to double-book table 5 for the same time`);
        await reservationUseCase.execute("res-002", 5, "Jane Smith", tomorrow);
        console.log(`[FAILURE] Reservation should have failed but succeeded!`);
    }
    catch (error) {
        console.log(`[SUCCESS] Caught expected error: ${error.message}`);
    }
    // Failed scenario (Past reservation)
    try {
        const pastDate = new Date();
        pastDate.setDate(pastDate.getDate() - 1);
        console.log(`[TEST 3] Scenario: Attempt to reserve in the past (${pastDate.toISOString()})`);
        await reservationUseCase.execute("res-003", 3, "Old Man", pastDate);
        console.log(`[FAILURE] Reservation should have failed due to past date!`);
    }
    catch (error) {
        console.log(`[SUCCESS] Caught expected error: ${error.message}`);
    }
    console.log("--- Test Scenarios Finished ---");
}
runTests().catch(console.error);
//# sourceMappingURL=main.js.map