const mongoose = require("mongoose");

const { productPlugin } = require("./plugins");

const orderItemSchema = new mongoose.Schema({
  product: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Product",
    required: true,
  },
  pricePerItem: {
    type: Number,
  },
  order: { type: mongoose.Schema.Types.ObjectId, ref: "Order", required: true },
  quantity: {
    type: Number,
    required: [true, "order item quantity is required"],
    default: 1,
  },
  totalPrice: { type: Number },
});

// plugins

orderItemSchema.plugin(productPlugin.calculateItemPricePlugin);

// virtuals

orderItemSchema.virtual("booking", {
  ref: "Booking",
  localField: "_id",
  foreignField: "orderItem",
});

// middlewares/hooks

orderItemSchema.pre(/^find/, function (next) {
  this.populate("product").populate("booking");
  next();
});

const OrderItem = mongoose.model("OrderItem", orderItemSchema);

module.exports = OrderItem;
