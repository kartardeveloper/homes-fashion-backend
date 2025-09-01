const mongoose = require("mongoose");

const { DeliveryStatus, OrderStatus, PaymentStatus } = require("./constants");

const orderSchema = new mongoose.Schema({
  customer: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Customer",
    required: true,
  },
  deliveryStatus: {
    type: String,
    enum: Object.values(DeliveryStatus),
    default: DeliveryStatus.PENDING,
  },
  orderStatus: {
    type: String,
    enum: Object.values(OrderStatus),
    default: OrderStatus.PENDING,
  },
  paymentStatus: {
    type: String,
    enum: Object.values(PaymentStatus),
    default: PaymentStatus.PENDING,
  },
  razorpayOrderId: String,
});

// virtuals

orderSchema.virtual("items", {
  ref: "OrderItem",
  localField: "_id",
  foreignField: "order",
});

orderSchema.virtual("totalItems", {
  ref: "OrderItem",
  localField: "_id",
  foreignField: "order",
  count: true,
});

orderSchema.virtual("totalPrice").get(function () {
  if (!this.items || !Array.isArray(this.items)) return 0;
  return this.items.reduce((sum, item) => sum + (item.totalPrice || 0), 0);
});

// middlewares/hooks

orderSchema.pre(/^find/, function (next) {
  this.populate("items").populate("totalItems");

  next();
});

const Order = mongoose.model("Order", orderSchema);

module.exports = Order;
