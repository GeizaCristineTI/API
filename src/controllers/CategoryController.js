const db = require("../models");

class CategoryController {
  // POST /categories - Cria uma nova categoria
  static async create(req, res) {
    try {
      const { name } = req.body;

      if (!name) {
        return res.status(400).json({ error: "Nome é obrigatório" });
      }

      const category = await db.Category.create({ name });
      res.status(201).json(category);
    } catch (error) {
      if (error.name === "SequelizeUniqueConstraintError") {
        return res
          .status(400)
          .json({ error: "Categoria com este nome já existe" });
      }
      res.status(500).json({ error: "Erro ao criar categoria" });
    }
  }

  // GET /categories - Lista todas as categorias
  static async findAll(req, res) {
    try {
      const categories = await db.Category.findAll({
        include: [
          { association: "products", attributes: ["id", "name", "price"] },
        ],
      });
      res.status(200).json(categories);
    } catch (error) {
      res.status(500).json({ error: "Erro ao buscar categorias" });
    }
  }

  // GET /categories/:id - Busca uma categoria pelo ID
  static async findById(req, res) {
    try {
      const { id } = req.params;
      const category = await db.Category.findByPk(id, {
        include: [
          {
            association: "products",
            attributes: ["id", "name", "description", "price"],
          },
        ],
      });

      if (!category) {
        return res.status(404).json({ error: "Categoria não encontrada" });
      }

      res.status(200).json(category);
    } catch (error) {
      res.status(500).json({ error: "Erro ao buscar categoria" });
    }
  }

  // PUT /categories/:id - Atualiza uma categoria
  static async update(req, res) {
    try {
      const { id } = req.params;
      const { name } = req.body;

      if (!name) {
        return res.status(400).json({ error: "Nome é obrigatório" });
      }

      const category = await db.Category.findByPk(id);
      if (!category) {
        return res.status(404).json({ error: "Categoria não encontrada" });
      }

      await category.update({ name });
      res.status(200).json(category);
    } catch (error) {
      if (error.name === "SequelizeUniqueConstraintError") {
        return res
          .status(400)
          .json({ error: "Categoria com este nome já existe" });
      }
      res.status(500).json({ error: "Erro ao atualizar categoria" });
    }
  }

  // DELETE /categories/:id - Deleta uma categoria
  static async delete(req, res) {
    try {
      const { id } = req.params;
      const category = await db.Category.findByPk(id);

      if (!category) {
        return res.status(404).json({ error: "Categoria não encontrada" });
      }

      await category.destroy();
      res.status(200).json({ message: "Categoria deletada com sucesso" });
    } catch (error) {
      res.status(500).json({ error: "Erro ao deletar categoria" });
    }
  }
}

module.exports = CategoryController;
