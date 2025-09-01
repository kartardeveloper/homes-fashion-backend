const Razorpay = require("razorpay");

class RazorpayAPI {
  constructor({ keyId, keySecret }) {
    this.client = new Razorpay({ key_id: keyId, key_secret: keySecret });
  }

  async createOrder({ amount, currency = null, receipt = null, notes = null }) {
    if (!currency) {
      currency = "INR";
    }

    amount = currency === "INR" ? amount * 100 : amount;

    const orderDetails = { amount, currency, receipt, notes };
    const order = await this.client.orders.create(orderDetails);
    return order;
  }
}

module.exports = RazorpayAPI;
