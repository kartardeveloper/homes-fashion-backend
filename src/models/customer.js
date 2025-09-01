const mongoose = require("mongoose");

const baseUser = require("./user");
const { userPlugin } = require("./plugins");
const { UserRole } = require("./constants");

const customerSchema = new mongoose.Schema({
  ...baseUser({ requirePhone: true }),
  addresses: [{ type: mongoose.Schema.Types.ObjectId, ref: "Address" }],
  role: {
    type: String,
    enum: [UserRole.CUSTOMER],
    required: true,
    default: UserRole.CUSTOMER,
  },
});

// plugins

customerSchema.plugin(userPlugin.filterActivePlugin);
customerSchema.plugin(userPlugin.generateNamePlugin);
customerSchema.plugin(userPlugin.hasRolePlugin);

// virtuals

customerSchema.virtual("bookings", {
  ref: "Booking",
  localField: "_id",
  foreignField: "customer",
});

customerSchema.virtual("bookingsCount", {
  ref: "Booking",
  localField: "_id",
  foreignField: "customer",
  count: true,
});

// middlewares/hooks

customerSchema.pre(/^find/, function (next) {
  this.populate("avatar");
  next();
});

const Customer = mongoose.model("Customer", customerSchema);

module.exports = Customer;
