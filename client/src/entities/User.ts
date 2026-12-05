export default class User {
  constructor(
    public id: number,
    public firstName: string,
    public lastName: string,
    public email: string,
    public phone: string,
    public createdAt: string,
    public roleId: number,
  ) {}
}