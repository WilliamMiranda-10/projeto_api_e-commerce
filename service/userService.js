import { hashPassword } from "../utils/hashPassword.js";
import UserRepository from "../repository/UserRepository.js";

class UserService {
  async createUser(data) {
    const passwordHash = await hashPassword(data.password);

    return await new UserRepository().create({
      name: data.name,
      email: data.email,
      passwordHash,
    });
  }
}



export default UserService