import { Reservation } from "../domain/Reservation.js";
export interface IReservationRepository {
    isTableAvailable(tableNumber: number, dateTime: Date): Promise<boolean>;
    save(reservation: Reservation): Promise<void>;
}
//# sourceMappingURL=IReservationRepository.d.ts.map