import CategoryService from "../service/categoryService.js";

class CategoryController {
  async create(req, res) {
    try {
      const categoryService = new CategoryService();

      const category = await categoryService.createCategory(req.body);

      res
        .status(201)
        .json({ message: "Categoria criada com sucesso.", category });
    } catch (error) {
      return res
        .status(error.statusCode || 500)
        .json({ error: error.message || "Erro interno do servidor" });
    }
  }

  async findAll(req, res) {
    try {
      const categoryService = new CategoryService();
      const categories = await categoryService.findAll();

      res.status(200).json(categories);
    } catch (error) {
      return res
        .status(error.statusCode || 500)
        .json({ error: error.message || "Erro interno do servidor" });
    }
  }

  async findById(req, res) {
    try {
      const { id } = req.params;

      const categoryService = new CategoryService();

      const category = await categoryService.findCategoryById(id);

      res.status(200).json(category);
    } catch (error) {
      return res
        .status(error.statusCode || 500)
        .json({ error: error.message || "Erro interno do servidor" });
    }
  }

  async update(req, res) {
    try {
      const { id } = req.params;

      const categoryService = new CategoryService();

      const category = await categoryService.updateCategory(id, req.body);

      return res.status(200).json(category);
    } catch (error) {
      return res
        .status(error.statusCode || 500)
        .json({ error: error.message || "Erro interno do servidor" });
    }
  }

  async delete(req, res) {
    try {
      const { id } = req.params;

      const categoryService = new CategoryService();

      await categoryService.deleteCategory(id);

      res.status(200).json({ message: "Categoria excluído com sucesso." });
    } catch (error) {
      if(error.code === "23503"){
        
      }
      return res
        .status(error.statusCode || 500)
        .json({ error: error.message || "Erro interno do servidor" });
    }
  }
}

export default CategoryController;
