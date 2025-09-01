const { checkSchema } = require("express-validator");

const {
  DeliveryStatus,
  OrderStatus,
  PaymentStatus,
} = require("./../models/constants");
const { validateRequestUser } = require("./../utils/user");
const paginationSchema = require("./pagination");
const sortingSchema = require("./sorting");

const getOrder = checkSchema(
  {
    customerId: {
      in: ["params", "body"],
      customSanitizer: {
        options: validateRequestUser("customerId"),
      },
      isMongoId: { errorMessage: "invalid customer id" },
      optional: true,
    },
    customer: {
      customSanitizer: {
        options: (value, { req, location, path }) => {
          return req.params?.customerId || req.query?.customerId;
        },
      },
    },
    orderId: {
      in: ["params", "query"],
      isMongoId: { errorMessage: "invalid order id" },
      optional: true,
    },
    id: {
      customSanitizer: {
        options: (value, { req, location, path }) => {
          return req.query?.orderId || req.params?.orderId;
        },
      },
    },
    deliveryStatus: {
      isString: true,
      trim: true,
      isIn: {
        options: [Object.values(DeliveryStatus)],
        errorMessage: "invalid deliveryStatus",
      },
      optional: true,
    },
    orderStatus: {
      isString: true,
      trim: true,
      isIn: {
        options: [Object.values(OrderStatus)],
        errorMessage: "invalid orderStatus",
      },
      optional: true,
    },
    paymentStatus: {
      isString: true,
      trim: true,
      isIn: {
        options: [Object.values(PaymentStatus)],
        errorMessage: "invalid paymentStatus",
      },
      optional: true,
    },
    ...paginationSchema,
    ...sortingSchema,
  },
  ["query"]
);

const updateOrder = checkSchema(
  {
    orderId: {
      in: ["body", "query"],
      notEmpty: {
        errorMessage: "order id is required",
      },
      isMongoId: { errorMessage: "invalid order id" },
    },
    id: {
      customSanitizer: {
        options: (value, { req, location, path }) => {
          return req.body?.orderId || req.query?.orderId;
        },
      },
    },
    deliveryStatus: {
      isString: true,
      trim: true,
      isIn: {
        options: [Object.values(DeliveryStatus)],
        errorMessage: "invalid deliveryStatus",
      },
      optional: true,
    },
    orderStatus: {
      isString: true,
      trim: true,
      isIn: {
        options: [Object.values(OrderStatus)],
        errorMessage: "invalid orderStatus",
      },
      optional: true,
    },
    paymentStatus: {
      isString: true,
      trim: true,
      isIn: {
        options: [Object.values(PaymentStatus)],
        errorMessage: "invalid paymentStatus",
      },
      optional: true,
    },
  },
  ["body"]
);

const deleteOrder = checkSchema(
  {
    orderId: {
      in: ["params", "query"],
      notEmpty: {
        errorMessage: "order id is required",
      },
      isMongoId: { errorMessage: "invalid order id" },
    },
    id: {
      customSanitizer: {
        options: (value, { req, location, path }) => {
          return req.query?.orderId || req.params?.orderId;
        },
      },
    },
  },
  ["query"]
);

module.exports = {
  deleteOrder,
  getOrder,
  updateOrder,
};
