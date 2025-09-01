const { checkSchema } = require("express-validator");

const { validateRequestUser } = require("./../utils/user");
const { BookingStatus } = require("./../models/constants");
const paginationSchema = require("./pagination");
const sortingSchema = require("./sorting");

const getBooking = checkSchema(
  {
    bookingId: {
      optional: true,
      isMongoId: { errorMessage: "invalid booking id" },
    },
    id: {
      customSanitizer: {
        options: (value, { req, location, path }) => {
          return req.params?.bookingId || req.query?.bookingId || value;
        },
      },
    },
    customerId: {
      optional: true,
      customSanitizer: {
        options: validateRequestUser("customerId"),
      },
      isMongoId: { errorMessage: "invalid customer id" },
    },
    customer: {
      customSanitizer: {
        options: (value, { req, location, path }) => {
          return req.params?.customerId || req.query?.customerId;
        },
      },
    },
    partnerId: {
      optional: true,
      customSanitizer: {
        options: validateRequestUser("partnerId"),
      },
      isMongoId: { errorMessage: "invalid partner id" },
    },
    partner: {
      customSanitizer: {
        options: (value, { req, location, path }) => {
          return req.params?.partnerId || req.query?.partnerId;
        },
      },
    },
    ...paginationSchema,
    ...sortingSchema,
  },
  ["params", "query"]
);

const updateBooking = checkSchema(
  {
    bookingId: {
      in: ["params", "body"],
      notEmpty: {
        errorMessage: "booking id is required",
      },
      isMongoId: { errorMessage: "invalid booking id" },
    },
    id: {
      customSanitizer: {
        options: (value, { req, location, path }) => {
          return req.body?.bookingId || req.params?.bookingId || value;
        },
      },
    },
    partner: {
      optional: true,
      isMongoId: { errorMessage: "invalid partner id" },
    },
    status: {
      optional: true,
      isString: true,
      trim: true,
      isIn: {
        options: [Object.values(BookingStatus)],
        errorMessage: "invalid booking status",
      },
    },
  },
  ["body"]
);

const deleteBooking = checkSchema(
  {
    bookingId: {
      in: ["params", "query"],
      notEmpty: {
        errorMessage: "booking id is required",
      },
      isMongoId: { errorMessage: "invalid booking id" },
    },
    id: {
      customSanitizer: {
        options: (value, { req, location, path }) => {
          return req.params?.bookingId || req.query?.bookingId || value;
        },
      },
    },
  },
  ["query"]
);

module.exports = {
  deleteBooking,
  getBooking,
  updateBooking,
};
