import User from './User';

export default class Employee extends User {
  constructor(
    user: User,
    public companyId: number,
    public officeId: number,
    public employeeTypeId: number,
  ) {
    super(
      user.id,
      user.firstName,
      user.lastName,
      user.email,
      user.phone,
      user.createdAt,
      user.roleId,
    );
  }
}