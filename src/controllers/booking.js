const DocumentFactory = require("./handler");
const { Booking } = require("./../models");
const { createBooking } = require("./../utils/product");
const { validatePayment } = require("./../utils/razorpay");

const document = new DocumentFactory(Booking);

const getBooking = document.get({ populateOptions: { path: "orderItem" } });

const scheduleBooking = async function (request, response, next) {
  let razorpaySignature = request.get("x-razorpay-signature");
  const isWebhookReq = razorpaySignature ? true : false;
  const {
    razorpay_payment_id: paymentId,
    razorpay_order_id: orderId,
    razorpay_signature,
  } = request.body;

  razorpaySignature = razorpaySignature
    ? razorpaySignature
    : razorpay_signature;

  const paymentDetails = validatePayment({
    paymentId,
    orderId,
    webhookBody: request.body,
    razorpaySignature,
    webhookReq: isWebhookReq,
  });

  const { valid, payload } = paymentDetails;
  let bookingIds = [];

  if (valid) {
    const bookings = await createBooking(payload);
    bookingIds = bookings?.map((booking) => booking?.id);
  }

  return response
    .status(200)
    .json({ data: { bookingId: bookingIds }, status: "success" });
};

const updateBooking = document.updateOne();
const deleteBooking = document.deleteOne();

module.exports = {
  getBooking,
  deleteBooking,
  scheduleBooking,
  updateBooking,
};
