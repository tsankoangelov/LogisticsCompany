import User from './User';

export default class Client extends User {
  constructor(
    user: User,
    public defaultAddress: string,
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