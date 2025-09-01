const crypto = require("crypto");

const logger = require("./../logger");
const RazorpayAPI = require("./../razorpay");
const {
  RAZORPAY_KEY_ID,
  RAZORPAY_KEY_SECRET,
  RAZORPAY_WEBHOOK_SECRET,
} = require("./../constants");

const razorpayConfig = {
  keyId: RAZORPAY_KEY_ID,
  keySecret: RAZORPAY_KEY_SECRET,
};

const createRazorpayOrder = async function ({
  amount,
  currency,
  receipt,
  notes,
}) {
  const razorpay = new RazorpayAPI(razorpayConfig);
  const razorpayOrder = await razorpay.createOrder({
    amount,
    currency,
    receipt,
    notes,
  });

  return razorpayOrder;
};

const validatePayment = function ({
  paymentId,
  orderId,
  webhookBody,
  razorpaySignature,
  webhookReq = false,
} = {}) {
  const paymentDetails = {
    valid: false,
    payload: webhookBody || { paymentId, orderId },
  };

  try {
    const isWebhookRequest = webhookReq && webhookBody && razorpaySignature;
    const isClientSideRequest =
      paymentId && orderId && razorpaySignature && !webhookReq;

    if (!isWebhookRequest && !isClientSideRequest) {
      throw new Error("invalid request payload");
    }

    const secret = isWebhookRequest
      ? RAZORPAY_WEBHOOK_SECRET
      : RAZORPAY_KEY_SECRET;
    const hmac = crypto.createHmac("sha256", secret);
    const reqBody = isWebhookRequest
      ? JSON.stringify(webhookBody)
      : orderId + "|" + paymentId;
    hmac.update(reqBody);
    const generatedSignature = hmac.digest("hex");

    paymentDetails.valid = generatedSignature === razorpaySignature;
  } catch (error) {
    logger.error(error);
  }

  return paymentDetails;
};

module.exports = { createRazorpayOrder, validatePayment };
