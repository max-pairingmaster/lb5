import { Reservation } from "../domain/Reservation.js";
export class ReservationUseCase {
    reservationRepository;
    constructor(reservationRepository) {
        this.reservationRepository = reservationRepository;
    }
    async execute(id, tableNumber, customerName, dateTime) {
        const isAvailable = await this.reservationRepository.isTableAvailable(tableNumber, dateTime);
        if (!isAvailable) {
            throw new Error(`Table ${tableNumber} is already reserved for ${dateTime.toISOString()}`);
        }
        const reservation = new Reservation(id, tableNumber, customerName, dateTime);
        await this.reservationRepository.save(reservation);
        return reservation;
    }
}
//# sourceMappingURL=ReservationUseCase.js.map