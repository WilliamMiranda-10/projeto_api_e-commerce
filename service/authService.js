import AppError from "../errors/AppError.js";
import UserRepository from "../repository/UserRepository.js";
import { comparePassword } from "../utils/hashPassword.js";
import { generateToken } from "../utils/jwt.js";

class AuthService {
  async login(data) {
    const userRepository = new UserRepository();

    const user = await userRepository.findByEmail(data.email);

    if (!user) {
      throw new AppError("E-mail ou senha inválidos.", 401);
    }

    const isPasswordValid = await comparePassword(
      data.password,
      user.password_hash
    );

    if (!isPasswordValid) {
      throw new AppError("E-mail ou senha inválidos.", 401);
    }

    const token = generateToken({
      id: user.id,
      email: user.email,
    });

    return token;
  }
}

export default AuthService;
