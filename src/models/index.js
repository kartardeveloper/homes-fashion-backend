const mongoose = require("mongoose");
const { documentPlugin, schemaOptionsPlugin } = require("./plugins");

// register global plugins
mongoose.plugin(documentPlugin.validateRefsExistPlugin);
mongoose.plugin(schemaOptionsPlugin);

const Address = require("./address");
const Admin = require("./admin");
const Booking = require("./booking");
const Cart = require("./cart");
const CartItem = require("./cartItem");
const Category = require("./category");
const Collection = require("./collection");
const Customer = require("./customer");
const Media = require("./media");
const Order = require("./order");
const OrderItem = require("./orderItem");
const Partner = require("./partner");
const Product = require("./product");

module.exports = {
  Address,
  Admin,
  Booking,
  Cart,
  CartItem,
  Category,
  Collection,
  Customer,
  Media,
  Order,
  OrderItem,
  Partner,
  Product,
};
