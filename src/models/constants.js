const BookingStatus = Object.freeze({
  PENDING: "pending",
  CONFIRMED: "confirmed",
  COMPLETED: "completed",
  CANCELLED: "cancelled",
});

const MediaType = Object.freeze({
  IMAGE: "image",
  VIDEO: "video",
});

const PaymentStatus = Object.freeze({
  PENDING: "pending",
  FAILED: "failed",
  PAID: "paid",
});

const DeliveryStatus = Object.freeze({
  PENDING: "pending",
  DELIVERED: "delivered",
  OUT_FOR_DELIVERY: "out for delivery",
  DELAYED: "delayed",
  FAILED: "failed",
});

const OrderStatus = Object.freeze({
  PENDING: "pending",
  FULFILLED: "fulfilled",
  UNFULFILLED: "unfulfilled",
  SCHEDULED: "scheduled",
  ON_HOLD: "on hold",
});

const ProductStatus = Object.freeze({
  ACTIVE: "active",
  DRAFT: "draft",
});

const UserRole = Object.freeze({
  ADMIN: "admin",
  PARTNER: "partner",
  CUSTOMER: "customer",
});

const PartnerVerificationStatus = Object.freeze({
  APPROVED: "approved",
  PENDING: "pending",
  REJECTED: "rejected",
});

module.exports = {
  BookingStatus,
  DeliveryStatus,
  MediaType,
  OrderStatus,
  PartnerVerificationStatus,
  PaymentStatus,
  ProductStatus,
  UserRole,
};
