import { Reservation } from "../domain/Reservation.js";
import type { IReservationRepository } from "./IReservationRepository.js";
export declare class ReservationUseCase {
    private readonly reservationRepository;
    constructor(reservationRepository: IReservationRepository);
    execute(id: string, tableNumber: number, customerName: string, dateTime: Date): Promise<Reservation>;
}
//# sourceMappingURL=ReservationUseCase.d.ts.map