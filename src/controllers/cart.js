const DocumentFactory = require("./handler");
const { Cart, CartItem } = require("./../models");

const document = new DocumentFactory(Cart);
const cartItemDocument = new DocumentFactory(CartItem);

const getCart = document.get();
const addToCart = cartItemDocument.createOne();
const updateCartItem = cartItemDocument.updateOne();
const deleteCartItem = cartItemDocument.deleteOne();

module.exports = {
  getCart,
  addToCart,
  updateCartItem,
  deleteCartItem,
};
