export default class Package {
  constructor(
    public id: number,
    public senderClientId: number,
    public receiverClientId: number,
    public senderOfficeId: number,
    public deliveryOfficeId: number | null,
    public deliveryAddress: string | null,
    public weightKg: string,
    public tariffId: number,
    public statusId: number,
    public registeredAt: string,
    public registeredByEmployeeId: number,
    public isPaid: boolean,
  ) {}
}