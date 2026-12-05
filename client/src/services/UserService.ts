//const USERS_API_BASE = 'http://localhost:3000/api/users';

import type Client from '../entities/Client';
import type User from '../entities/User';

type RegisterClientInput = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  password: string;
  defaultAddress: string;
};

type LoginCredentials = {
  email: string;
  password: string;
};

class UserService {
  // POST /api/auth/register
  async registerClient(_input: RegisterClientInput): Promise<Client> {
    throw new Error('registerClient is not implemented yet.');
  }

  // POST /api/auth/login
  async login(_credentials: LoginCredentials): Promise<User> {
    throw new Error('login is not implemented yet.');
  }

  // GET /api/auth/me
  async getCurrentUser(): Promise<User | null> {
    throw new Error('getCurrentUser is not implemented yet.');
  }

  // PATCH /api/users/:userId/role
  async assignRole(_userId: number, _roleId: number): Promise<void> {
    throw new Error('assignRole is not implemented yet.');
  }
}

const userService = new UserService();
export default userService;