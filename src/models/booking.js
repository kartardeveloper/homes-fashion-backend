const mongoose = require("mongoose");

const { BookingStatus } = require("./constants");

const bookingSchema = new mongoose.Schema({
  address: { type: mongoose.Schema.Types.ObjectId, ref: "Address" },
  bookedAt: { type: Date, default: Date.now },
  completedAt: Date,
  customer: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Customer",
    required: true,
  },
  orderItem: { type: mongoose.Schema.Types.ObjectId, ref: "OrderItem" },
  partner: { type: mongoose.Schema.Types.ObjectId, ref: "Partner" },
  scheduledAt: { type: Date, required: [true, "booking time is required"] },
  status: {
    type: String,
    enum: Object.values(BookingStatus),
    default: BookingStatus.PENDING,
  },
});

// middlewares/hooks

bookingSchema.pre(/^find/, function (next) {
  this.populate("address").populate("customer").populate("partner");

  next();
});

const Booking = mongoose.model("Booking", bookingSchema);

module.exports = Booking;
