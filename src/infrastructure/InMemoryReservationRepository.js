import { Reservation } from "../domain/Reservation.js";
export class InMemoryReservationRepository {
    reservations = [];
    async isTableAvailable(tableNumber, dateTime) {
        const isReserved = this.reservations.some((res) => res.tableNumber === tableNumber &&
            res.dateTime.getTime() === dateTime.getTime());
        return !isReserved;
    }
    async save(reservation) {
        this.reservations.push(reservation);
    }
}
//# sourceMappingURL=InMemoryReservationRepository.js.map