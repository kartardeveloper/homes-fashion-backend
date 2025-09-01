const DocumentFactory = require("./handler");
const { Category } = require("./../models");

const document = new DocumentFactory(Category);

const getCategory = document.get({ searchIn: ["title", "description"] });
const addCategory = document.createOne();
const updateCategory = document.updateOne();
const deleteCategory = document.deleteOne();

module.exports = {
  addCategory,
  getCategory,
  deleteCategory,
  updateCategory,
};
