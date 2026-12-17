import { Router } from "express";
import {
  categoryIdSchema,
  createCategorySchema,
  updateCategorySchema,
} from "../schemas/categorySchema.js";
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

router.get(
  "/:id",
  validateSchema(categoryIdSchema, "params"),
  categoryController.findById.bind(categoryController)
);

router.patch(
  "/:id",
  validateSchema(categoryIdSchema, "params"),
  validateSchema(updateCategorySchema),
  categoryController.update.bind(categoryController)
);

router.delete(
  "/:id",
  validateSchema(categoryIdSchema, "params"),
  categoryController.delete.bind(categoryController)
);

export default router;
