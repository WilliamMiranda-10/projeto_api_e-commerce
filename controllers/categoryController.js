import CategoryService from "../service/categoryService.js";

class CategoryController {
  async create(req, res) {
    try {
      const category = await new CategoryService().createCategory(req.body);

      res
        .status(201)
        .json({ message: "Categoria criada com sucesso.", category });
    } catch (error) {
      return res
        .status(error.statusCode || 500)
        .json({ error: error.message || "Erro interno do servidor" });
    }
  }
}

export default CategoryController


