import AppError from "../errors/AppError.js";
import UserRepository from "../repository/UserRepository.js";
import { comparePassword } from "../utils/hashPassword.js";
import { gerarToken } from "../utils/jwt.js";

class AuthService {
  async login(data) {
    const userRepository = new UserRepository();

    const user = await userRepository.findByEmail(data.email);

    if (!user) {
      throw new AppError("Usuário não encontrado.", 404);
    }

    const validatePassword = await comparePassword(
      data.password,
      user.password_hash
    );

    if (!validatePassword) {
      throw new AppError("Senha inválida", 401);
    }

    const token = gerarToken({
      id: user.id,
      email: user.email,
    });

    return token;
  }
}

export default AuthService;
