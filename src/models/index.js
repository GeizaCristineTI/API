const fs = require("fs");
const path = require("path");
const Sequelize = require("sequelize");
const config = require("../config/database");

const sequelize = new Sequelize(config[process.env.NODE_ENV || "development"]);

const db = {};

// Importar models
const modelsDir = path.join(__dirname);
fs.readdirSync(modelsDir).forEach((file) => {
  if (file !== "index.js" && file.endsWith(".js")) {
    const model = require(path.join(modelsDir, file))(
      sequelize,
      Sequelize.DataTypes
    );
    db[model.name] = model;
  }
});

// Executar asociações
Object.keys(db).forEach((modelName) => {
  if (db[modelName].associate) {
    db[modelName].associate(db);
  }
});

db.sequelize = sequelize;
db.Sequelize = Sequelize;

module.exports = db;
