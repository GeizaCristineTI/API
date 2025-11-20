const db = require("../models");

class ProductController {
  // POST /products - Cria um novo produto
  static async create(req, res) {
    try {
      const { name, description, price, categoryId } = req.body;

      // Validações
      if (!name || !price || !categoryId) {
        return res
          .status(400)
          .json({ error: "Nome, preço e categoryId são obrigatórios" });
      }

      // Verifica se a categoria existe
      const category = await db.Category.findByPk(categoryId);
      if (!category) {
        return res.status(404).json({ error: "Categoria não encontrada" });
      }

      const product = await db.Product.create({
        name,
        description,
        price,
        categoryId,
      });

      res.status(201).json(product);
    } catch (error) {
      res.status(500).json({ error: "Erro ao criar produto" });
    }
  }

  // GET /products - Lista todos os produtos
  static async findAll(req, res) {
    try {
      const products = await db.Product.findAll({
        include: [{ association: "category", attributes: ["id", "name"] }],
      });
      res.status(200).json(products);
    } catch (error) {
      res.status(500).json({ error: "Erro ao buscar produtos" });
    }
  }

  // GET /products/:id - Busca um produto pelo ID
  static async findById(req, res) {
    try {
      const { id } = req.params;
      const product = await db.Product.findByPk(id, {
        include: [{ association: "category", attributes: ["id", "name"] }],
      });

      if (!product) {
        return res.status(404).json({ error: "Produto não encontrado" });
      }

      res.status(200).json(product);
    } catch (error) {
      res.status(500).json({ error: "Erro ao buscar produto" });
    }
  }

  // PUT /products/:id - Atualiza um produto
  static async update(req, res) {
    try {
      const { id } = req.params;
      const { name, description, price, categoryId } = req.body;

      const product = await db.Product.findByPk(id);
      if (!product) {
        return res.status(404).json({ error: "Produto não encontrado" });
      }

      // Se categoryId foi fornecido, verifica se a categoria existe
      if (categoryId) {
        const category = await db.Category.findByPk(categoryId);
        if (!category) {
          return res.status(404).json({ error: "Categoria não encontrada" });
        }
      }

      await product.update({
        name: name !== undefined ? name : product.name,
        description:
          description !== undefined ? description : product.description,
        price: price !== undefined ? price : product.price,
        categoryId: categoryId !== undefined ? categoryId : product.categoryId,
      });

      res.status(200).json(product);
    } catch (error) {
      res.status(500).json({ error: "Erro ao atualizar produto" });
    }
  }

  // DELETE /products/:id - Deleta um produto
  static async delete(req, res) {
    try {
      const { id } = req.params;
      const product = await db.Product.findByPk(id);

      if (!product) {
        return res.status(404).json({ error: "Produto não encontrado" });
      }

      await product.destroy();
      res.status(200).json({ message: "Produto deletado com sucesso" });
    } catch (error) {
      res.status(500).json({ error: "Erro ao deletar produto" });
    }
  }
}

module.exports = ProductController;
