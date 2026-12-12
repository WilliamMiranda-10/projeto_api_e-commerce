import AuthService from "../service/authService.js";

class AuthController {
  async login(req, res) {
    try {
      const token = await new AuthService().login(req.body);
      
      res.status(200).json({ message: "Login realizado com sucesso.", token });
    } catch (error) {
      return res
        .status(error.statusCode || 500)
        .json({ error: error.message || "Erro interno do servidor" });
    }
  }
}

export default AuthController;
