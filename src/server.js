require("dotenv").config();
const express = require("express");
const db = require("./models");
const logMiddleware = require("./middlewares/logMiddleware");
const categoryRoutes = require("./routes/categoryRoutes");
const productRoutes = require("./routes/productRoutes");

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Log middleware
app.use(logMiddleware);

// Rotas
app.use("/", categoryRoutes);
app.use("/", productRoutes);

// Rota health check
app.get("/health", (req, res) => {
  res.status(200).json({ message: "API is running" });
});

// Tratamento de erros 404
app.use((req, res) => {
  res.status(404).json({ error: "Rota não encontrada" });
});

// Sincronizar banco de dados e iniciar servidor
db.sequelize
  .sync()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Servidor rodando na porta ${PORT}`);
    });
  })
  .catch((error) => {
    console.error("Erro ao conectar ao banco de dados:", error);
    process.exit(1);
  });
