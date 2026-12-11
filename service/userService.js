import { hashPassword } from "../utils/hashPassword.js";
import UserRepository from "../repository/UserRepository.js";
import AppError from "../errors/AppError.js";

class UserService {
  async createUser(data) {
    const existingUser = await new UserRepository().findByEmail(data.email);

    if (existingUser) {
      throw new AppError("Email ja cadastrado.", 409);
    }

    const passwordHash = await hashPassword(data.password);

    return await new UserRepository().create({
      name: data.name,
      email: data.email,
      passwordHash,
    });
  }

  async getUserById(id) {
    const user = await new UserRepository().findById(id);

    if (!user) {
      throw new AppError("Usuário não encontrado.", 404);
    }

    return user;
  }

  async updateUser(id, data) {
    const userRepository = new UserRepository();

    const user = await userRepository.findById(id);

    if (!user) {
      throw new AppError("Usuário não encontrado.", 404);
    }

    if (data.email && data.email !== user.email) {
      const existingUser = await userRepository.findByEmail(data.email);

      if (existingUser) {
        throw new AppError("E-mail já cadastrado.", 409);
      }
    }

    const updateData = { ...data };

    if (updateData.password) {
      updateData.passwordHash = await hashPassword(updateData.password);
      delete updateData.password;
    }

    return await userRepository.update(id, updateData);
  }

  async deleteUser(id) {
    const userRepository = new UserRepository();

    const user = await userRepository.findById(id);

    if (!user) {
      throw new AppError("Usuário não encontrado.", 404);
    }

    return await userRepository.delete(id);
  }
}

export default UserService;
