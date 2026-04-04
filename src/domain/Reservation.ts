export class Reservation {
  constructor(
    public readonly id: string,
    public readonly tableNumber: number,
    public readonly customerName: string,
    public readonly dateTime: Date
  ) {
    this.validate();
  }

  private validate(): void {
    const now = new Date();
    if (this.dateTime < now) {
      throw new Error("Cannot reserve in the past");
    }
  }
}
