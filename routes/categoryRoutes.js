import { Router } from "express";
import { createCategorySchema } from "../schemas/categorySchema.js";
import CategoryController from "../controllers/categoryController.js";
import validateSchema from "../middlewares/validateSchema.js";

const router = Router();

const categoryController = new CategoryController();

router.post(
  "/",
  validateSchema(createCategorySchema),
  categoryController.create.bind(categoryController)
);

router.get("/", categoryController.findAll.bind(categoryController));

router.get("/:id", categoryController.findById.bind(categoryController));

export default router;
