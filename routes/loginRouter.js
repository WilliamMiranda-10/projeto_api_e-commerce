import { Router } from "express";
import AuthController from "../controllers/authController.js";
import validateSchema from "../middlewares/validateSchema.js";
import { loginSchema } from "../schemas/loginSchema.js";

const router = Router();

const authController = new AuthController();

router.post(
  "/login",
  validateSchema(loginSchema),
  authController.login.bind(authController)
);

export default router;
