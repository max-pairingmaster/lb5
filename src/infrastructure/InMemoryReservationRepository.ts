import { Reservation } from "../domain/Reservation.js";
import type { IReservationRepository } from "../application/IReservationRepository.js";

export class InMemoryReservationRepository implements IReservationRepository {
  private reservations: Reservation[] = [];

  async isTableAvailable(tableNumber: number, dateTime: Date): Promise<boolean> {
    const isReserved = this.reservations.some(
      (res) =>
        res.tableNumber === tableNumber &&
        res.dateTime.getTime() === dateTime.getTime()
    );
    return !isReserved;
  }

  async save(reservation: Reservation): Promise<void> {
    this.reservations.push(reservation);
  }
}
