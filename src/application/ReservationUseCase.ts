import { Reservation } from "../domain/Reservation.js";
import type { IReservationRepository } from "./IReservationRepository.js";

export class ReservationUseCase {
  constructor(private readonly reservationRepository: IReservationRepository) {}

  async execute(
    id: string,
    tableNumber: number,
    customerName: string,
    dateTime: Date
  ): Promise<Reservation> {
    const isAvailable = await this.reservationRepository.isTableAvailable(
      tableNumber,
      dateTime
    );

    if (!isAvailable) {
      throw new Error(`Table ${tableNumber} is already reserved for ${dateTime.toISOString()}`);
    }

    const reservation = new Reservation(id, tableNumber, customerName, dateTime);
    await this.reservationRepository.save(reservation);

    return reservation;
  }
}
