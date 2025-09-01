const DocumentFactory = require("./handler");
const { Cart, Order } = require("./../models");
const { createOrder } = require("./../utils/product");

const document = new DocumentFactory(Order);

const getOrder = document.get();

const checkoutOrder = async function (request, response, next) {
  const cart = await Cart.findOne({ customer: request.user.id }).populate(
    "customer"
  );
  const order = await createOrder(cart);

  return response.status(200).json({ data: order, status: "success" });
};

const updateOrder = document.updateOne();
const deleteOrder = document.deleteOne();

module.exports = {
  getOrder,
  checkoutOrder,
  updateOrder,
  deleteOrder,
};
