const { Booking, Cart, CartItem, Order, OrderItem } = require("./../models");
const { createRazorpayOrder } = require("./razorpay");
const ApiError = require("./error");
const { BUSINESS_NAME } = require("./../constants");
const { PaymentStatus } = require("./../models/constants");

const createOrder = async function (cart) {
  try {
    if (!(cart instanceof Cart)) throw new ApiError("invalid cart data");

    const isCartEmpty =
      !cart?.items || (Array.isArray(cart?.items) && cart?.items.length === 0);

    if (isCartEmpty) return;

    const { totalPrice: amount, customer, items } = cart;
    const receipt = `receipt_${Date.now()}`;
    const currency = "INR";
    const description = items.map((item) => item?.product?.title).join("\n");
    const notes = Object.fromEntries(
      items.map((item) => ["productId", item?.product?.id])
    );
    const customerDetails = {
      name: customer?.name,
      email: customer?.email,
      contact: customer?.phone,
    };

    // delete failed order
    const failedOrder = Order.findOne({
      customer: customer?.id,
      paymentStatus: PaymentStatus.PENDING,
    });
    if (failedOrder) {
      await OrderItem.deleteMany({ order: failedOrder._id });
      await failedOrder.deleteOne;
    }

    const razorpayOrder = await createRazorpayOrder({
      amount,
      currency,
      receipt,
      notes,
    });

    const orderDetails = {
      amount: razorpayOrder.amount,
      curreny: razorpayOrder.currency,
      name: BUSINESS_NAME,
      description,
      image: null,
      order_id: razorpayOrder.id,
      notes: razorpayOrder.notes,
      prefill: customerDetails,
      remember_customer: true,
      readonly: { contact: true },
      send_sms_hash: true, //auto-read OTP for cards and netbanking pages
      retry: { enabled: true, max_count: 4 },
    };

    // create order
    const order = new Order({
      customer: customer.id,
      razorpayOrderId: razorpayOrder.id,
    });
    await order.save();

    const orderItemsPromises = items.map((item) => {
      const orderItem = new OrderItem({
        product: item.product.id,
        pricePerItem: item.pricePerItem,
        order: order.id,
        quantity: item.quantity,
        totalPrice: item.totalPrice,
      });
      return orderItem.save();
    });

    // Wait for all order items to save
    await Promise.all(orderItemsPromises);

    return orderDetails;
  } catch (error) {
    throw new ApiError(500, "try again later, couldn't place an order");
  }
};

const createBooking = async function (reqBody) {
  const razorpayOrderId =
    reqBody?.orderId || reqBody?.payload?.order?.entity?.id;
  const razorpayPaymentId =
    reqBody?.paymentId || reqBody?.payload?.payment?.entity?.id;

  const webhookEvent = reqBody?.event;

  const order = await Order.findOne({ razorpayOrderId }).populate("customer");
  const customerId = order?.customer?.id;

  if (!order || (!razorpayPaymentId && webhookEvent !== "order.paid")) return;

  if (order.paymentStatus !== PaymentStatus.PENDING) return;

  order.paymentStatus = PaymentStatus.PAID;
  await order.save();

  const cart = await Cart.findOne({ customer: customerId });
  const orderItems = order?.items;

  const bookings = cart?.items.map((item, index) => {
    const booking = new Booking({
      address: item?.address?.id,
      customer: customerId,
      orderItem: orderItems?.[index]?.id,
      scheduledAt: item?.scheduledAt,
    });

    return booking.save();
  });

  await Promise.all(bookings);

  // clear cart
  await CartItem.deleteMany({ cart: cart.id });

  return bookings;
};

module.exports = { createBooking, createOrder };
