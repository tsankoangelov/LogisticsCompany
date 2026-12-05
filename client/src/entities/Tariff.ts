export default class Tariff {
  constructor(
    public id: number,
    public companyId: number,
    public priceForKg: string,
    public priceForOffice: string,
    public priceForAddress: string,
    public validFrom: string,
    public validTo: string,
  ) {}
}