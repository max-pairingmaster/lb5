import { Reservation } from "../domain/Reservation.js";
import type { IReservationRepository } from "../application/IReservationRepository.js";
export declare class InMemoryReservationRepository implements IReservationRepository {
    private reservations;
    isTableAvailable(tableNumber: number, dateTime: Date): Promise<boolean>;
    save(reservation: Reservation): Promise<void>;
}
//# sourceMappingURL=InMemoryReservationRepository.d.ts.map