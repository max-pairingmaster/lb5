export class Reservation {
    id;
    tableNumber;
    customerName;
    dateTime;
    constructor(id, tableNumber, customerName, dateTime) {
        this.id = id;
        this.tableNumber = tableNumber;
        this.customerName = customerName;
        this.dateTime = dateTime;
        this.validate();
    }
    validate() {
        const now = new Date();
        if (this.dateTime < now) {
            throw new Error("Cannot reserve in the past");
        }
    }
}
//# sourceMappingURL=Reservation.js.map