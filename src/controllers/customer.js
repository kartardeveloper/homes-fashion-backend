const DocumentFactory = require("./handler");
const { Customer } = require("./../models");

const document = new DocumentFactory(Customer);

const getCustomer = document.get({
  searchIn: ["firstName", "lastName", "phone"],
});

const updateCustomer = document.updateOne();
const deleteCustomer = document.deleteOne();

module.exports = {
  getCustomer,
  deleteCustomer,
  updateCustomer,
};
