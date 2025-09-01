const { checkSchema } = require("express-validator");

const { validateRequestUser } = require("./../utils/user");
const paginationSchema = require("./pagination");
const sortingSchema = require("./sorting");

const getCustomer = checkSchema(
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
        options: (value, { req, location, path }) => {
          return req.params?.customerId || req.query?.customerId;
        },
      },
    },
    gender: {
      optional: true,
      isString: true,
      trim: true,
      isIn: {
        options: [["male", "female", "rather not say", "other"]],
        errorMessage: "invalid gender",
      },
    },
    search: {
      optional: true,
      isString: true,
      trim: true,
    },
    ...paginationSchema,
    ...sortingSchema,
  },
  ["query"]
);

const updateCustomer = checkSchema(
  {
    customerId: {
      in: ["params", "body"],
      customSanitizer: {
        options: validateRequestUser("customerId"),
      },
      notEmpty: {
        errorMessage: "customer id is required",
      },
      isMongoId: { errorMessage: "invalid customer id" },
    },
    id: {
      customSanitizer: {
        options: (value, { req, location, path }) => {
          return req.body?.customerId || req.params?.customerId;
        },
      },
    },
    avatar: {
      optional: true,
      isMongoId: { errorMessage: "invalid media id" },
    },
    dateOfBirth: {
      optional: true,
      isString: true,
      trim: true,
      toDate: true,
    },
    email: {
      optional: true,
      isString: true,
      trim: true,
      isEmail: {
        errorMessage: "invalid email",
      },
    },
    firstName: { optional: true, trim: true, isString: true },
    gender: {
      optional: true,
      isString: true,
      trim: true,
      isIn: {
        options: [["male", "female", "rather not say", "other"]],
        errorMessage: "invalid gender",
      },
    },
    lastName: { optional: true, trim: true, isString: true },
  },
  ["body"]
);

const deleteCustomer = checkSchema(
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
        options: (value, { req, location, path }) => {
          return req.params?.customerId || req.query?.customerId;
        },
      },
    },
  },
  ["query"]
);

module.exports = {
  deleteCustomer,
  getCustomer,
  updateCustomer,
};
