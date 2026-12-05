export default class Office {
  constructor(
    public id: number,
    public companyId: number,
    public city: string,
    public address: string,
    public phone: string,
  ) {}
}