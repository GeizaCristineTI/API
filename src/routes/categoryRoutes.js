const express = require("express");
const CategoryController = require("../controllers/CategoryController");

const router = express.Router();

router.post("/categories", CategoryController.create);
router.get("/categories", CategoryController.findAll);
router.get("/categories/:id", CategoryController.findById);
router.put("/categories/:id", CategoryController.update);
router.delete("/categories/:id", CategoryController.delete);

module.exports = router;
