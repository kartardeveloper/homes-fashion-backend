const mongoose = require("mongoose");

const cartSchema = new mongoose.Schema({
  customer: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Customer",
    required: true,
    unique: true,
  },
});

// middlewares/hooks

cartSchema.pre(/^find/, function (next) {
  this.populate("items");

  next();
});

// virtuals

cartSchema.virtual("items", {
  ref: "CartItem",
  localField: "_id",
  foreignField: "cart",
});

cartSchema.virtual("totalItems", {
  ref: "CartItem",
  localField: "_id",
  foreignField: "cart",
  count: true,
});

cartSchema.virtual("totalPrice").get(function () {
  if (!this.items || !Array.isArray(this.items)) return 0;
  return this.items.reduce((sum, item) => sum + (item.totalPrice || 0), 0);
});

const Cart = mongoose.model("Cart", cartSchema);

module.exports = Cart;
