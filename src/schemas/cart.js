const { checkSchema } = require("express-validator");

const { getUserCart, validateRequestUser } = require("./../utils/user");

const getCart = checkSchema(
  {
    customerId: {
      in: ["params", "query"],
      optional: true,
      customSanitizer: {
        options: validateRequestUser("customerId"),
      },
      isMongoId: { errorMessage: "invalid customer id" },
    },
    id: {
      customSanitizer: {
        options: getUserCart,
      },
    },
  },
  ["query"]
);

const addToCart = checkSchema(
  {
    customerId: {
      in: ["params", "body"],
      optional: true,
      customSanitizer: {
        options: validateRequestUser("customerId"),
      },
      isMongoId: { errorMessage: "invalid customer id" },
    },
    customer: {
      customSanitizer: {
        options: (value, { req, location, path }) => {
          return req.body?.customerId || req.params?.customerId;
        },
      },
    },
    cart: { customSanitizer: { options: getUserCart } },
    address: {
      notEmpty: {
        errorMessage: "delivery address is required",
      },
      isMongoId: { errorMessage: "invalid address id" },
    },
    product: {
      notEmpty: {
        errorMessage: "product is required",
      },
      isMongoId: { errorMessage: "invalid product id" },
    },
    quantity: {
      notEmpty: {
        errorMessage: "product quantity is required",
      },
      isNumeric: {
        errorMessage: "quantity must be a numeric value",
      },
      toInt: true,
    },
    bookingTime: {
      isString: true,
      trim: true,
      notEmpty: {
        errorMessage: "bookingTime is required",
      },
      toDate: true,
    },
    scheduledAt: {
      customSanitizer: {
        options: (value, { req, location, path }) => {
          return req.body?.bookingTime;
        },
      },
    },
  },
  ["body"]
);

const updateCartItem = checkSchema(
  {
    customerId: {
      in: ["params", "body"],
      optional: true,
      customSanitizer: {
        options: validateRequestUser("customerId"),
      },
      isMongoId: { errorMessage: "invalid customer id" },
    },
    customer: {
      customSanitizer: {
        options: (value, { req, location, path }) => {
          return req.body?.customerId || req.params?.customerId;
        },
      },
    },
    itemId: {
      in: ["params", "body"],
      notEmpty: {
        errorMessage: "cart item id is required",
      },
      isMongoId: { errorMessage: "invalid cart item id" },
    },
    id: {
      customSanitizer: {
        options: (value, { req, location, path }) => {
          return req.params?.itemId || req.query?.itemId;
        },
      },
    },
    address: {
      optional: true,
      isMongoId: { errorMessage: "invalid address id" },
    },
    quantity: {
      optional: true,
      isNumeric: {
        errorMessage: "quantity must be a numeric value",
      },
      toInt: true,
    },
    bookingTime: {
      optional: true,
      isString: true,
      trim: true,
      toDate: true,
    },
    scheduledAt: {
      customSanitizer: {
        options: (value, { req, location, path }) => {
          return req.body?.bookingTime;
        },
      },
    },
  },
  ["body"]
);

const deleteCartItem = checkSchema(
  {
    itemId: {
      in: ["params", "query"],
      notEmpty: {
        errorMessage: "cart item id is required",
      },
      isMongoId: { errorMessage: "invalid cart item id" },
    },
    id: {
      customSanitizer: {
        options: (value, { req, location, path }) => {
          return req.params?.itemId || req.query?.itemId;
        },
      },
    },
  },
  ["query"]
);

module.exports = {
  getCart,
  addToCart,
  updateCartItem,
  deleteCartItem,
};
