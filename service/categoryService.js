import AppError from "../errors/AppError.js";
import CategoryRepository from "../repository/categoryRepository.js";

class CategoryService {
  async createCategory(data) {
    const categoryRepository = new CategoryRepository();

    const existingCategory = await categoryRepository.findByName(data.name);

    if (existingCategory) {
      throw new AppError("Categoria já cadastrada.", 409);
    }

    return await categoryRepository.create(data);
  }

  async findAll() {
    const categoryRepository = new CategoryRepository();

    return categoryRepository.findAllCategory();
  }

  async findCategoryById(id) {
    const categoryRepository = new CategoryRepository();

    const category = await categoryRepository.findById(id);

    if (!category) {
      throw new AppError("Categoria não encontrada.", 404);
    }

    return category;
  }

  async updateCategory(id, data) {
    const categoryRepository = new CategoryRepository();

    const category = await categoryRepository.findById(id);

    if (!category) {
      throw new AppError("Categoria não encontrada.", 404);
    }

    if (Object.hasOwn(data, "name") && data.name !== category.name) {
      const existingCategory = await categoryRepository.findByName(data.name);

      if (existingCategory && existingCategory.id !== category.id) {
        throw new AppError("Categoria já cadastrada.", 409);
      }
    }
    return await categoryRepository.update(id, data);
  }

  async deleteCategory(id) {
    const categoryRepository = new CategoryRepository();

    const category = await categoryRepository.findById(id);

    if (!category) {
      throw new AppError("Categoria não encontrada.", 404);
    }

    try {
      await categoryRepository.delete(id);
    } catch (error) {
      if (error.code === "23503") {
        throw new AppError(
          "Não é possível excluir uma categoria associada a produtos",
          409
        );
      }

      throw error;
    }
  }
}

export default CategoryService;
