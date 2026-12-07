import { hashPassword } from "../utils/hashPassword.js";
import UserRepository from "../repository/UserRepository.js";
import AppError from "../errors/AppError.js";
import UserService from "../service/userService.js";

class UserController {
  async create(req, res) {
    try {
      const user = await new UserService().createUser(req.body);

      return res
        .status(201)
        .json({ message: "Usuário criado com sucesso!", user: user });
    } catch (error) {
      return res
        .status(error.statusCode || 500)
        .json({ error: error.message || "Erro interno do servidor" });
    }
  }

  async getById(req, res) {
    try {
      const { id } = req.params;

      if (id !== req.user.id) {
        throw new AppError("Acesso negado.", 403);
      }

      const user = await new UserService().getUserById(id);

      return res.status(200).json(user);
    } catch (error) {
      return res
        .status(error.statusCode || 500)
        .json({ error: error.message || "Erro interno no servidor" });
    }
  }

  //112

  //112

  async update(req, res) {
    try {
      const { body } = req;
      const { id } = req.params;

      if (id !== req.user.id) {
        return res.status(403).json({ message: "Acesso negado!" });
      }

      const userData = { ...body };

      if ("password" in userData && userData.password.trim() === "") {
        throw new AppError("A senha não pode estar vazia.", 400);
      }

      if ("password" in userData) {
        userData.password_hash = await hashPassword(userData.password);

        delete userData.password;
      }

      const result = await new UserService().updateUser(id, userData);

      return res
        .status(200)
        .json({ message: "Usuário atualizado com sucesso.", user: result });
    } catch (error) {
      return res
        .status(error.statusCode || 500)
        .json({ error: error.message || "Erro interno do servidor" });
    }
  }

  async deleteUser(req, res) {
    try {
      const { id } = req.params;

      if (id !== req.user.id) {
        return res.status(403).json({ message: "Acesso negado!" });
      }

      await new UserRepository().delete(id);

      return res.status(200).json({ message: "Usuário excluído com sucesso." });
    } catch (error) {
      return res
        .status(error.statusCode || 500)
        .json({ error: error.message || "Erro interno do servidor" });
    }
  }
}

export default UserController;
