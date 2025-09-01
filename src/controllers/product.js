const DocumentFactory = require("./handler");
const { Product } = require("./../models");

const document = new DocumentFactory(Product);

const getProduct = document.get({
  populateOptions: { path: "collections" },
  searchIn: ["title", "description", "tags"],
});

const addProduct = document.createOne();
const updateProduct = document.updateOne();
const deleteProduct = document.deleteOne();

module.exports = {
  addProduct,
  getProduct,
  deleteProduct,
  updateProduct,
};
