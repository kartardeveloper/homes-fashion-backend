const mongoose = require("mongoose");

const addressSchema = new mongoose.Schema({
  city: String,
  houseNumber: String,
  location: {
    type: { type: String, enum: ["Point"], default: "Point" },
    coordinates: { type: [Number], required: true },
  },
  state: String,
  street: String,
  zipCode: String,
});

const Address = mongoose.model("Address", addressSchema);

module.exports = Address;
