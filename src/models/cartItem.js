const mongoose = require("mongoose");

const { productPlugin } = require("./plugins");

const cartItemSchema = new mongoose.Schema({
  address: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Address",
    required: [true, "delivery address is required"],
  },
  cart: { type: mongoose.Schema.Types.ObjectId, ref: "Cart", required: true },
  product: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Product",
    required: true,
  },
  pricePerItem: {
    type: Number,
    // required: [true, "order price is required"],
  },
  quantity: {
    type: Number,
    required: [true, "order quantity is required"],
    default: 1,
  },
  scheduledAt: { type: Date, required: [true, "booking time is required"] },
  totalPrice: { type: Number },
});

// plugins

cartItemSchema.plugin(productPlugin.calculateItemPricePlugin);

// middlewares/hooks

cartItemSchema.pre(/^find/, function (next) {
  this.populate("address").populate("product");
  next();
});

const CartItem = mongoose.model("CartItem", cartItemSchema);

module.exports = CartItem;
