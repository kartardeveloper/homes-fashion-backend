const DocumentFactory = require("./handler");
const { Partner } = require("./../models");

const document = new DocumentFactory(Partner);

const getPartner = document.get({
  searchIn: ["firstName", "lastName", "phone"],
});

const updatePartner = document.updateOne();
const deletePartner = document.deleteOne();

module.exports = {
  getPartner,
  deletePartner,
  updatePartner,
};
