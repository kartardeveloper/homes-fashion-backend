const { checkSchema } = require("express-validator");

const { validateRequestUser } = require("./../utils/user");
const paginationSchema = require("./pagination");
const sortingSchema = require("./sorting");

const getPartner = checkSchema(
  {
    partnerId: {
      in: ["params", "query"],
      optional: true,
      customSanitizer: {
        options: validateRequestUser("partnerId"),
      },
      isMongoId: { errorMessage: "invalid partner id" },
    },
    id: {
      customSanitizer: {
        options: (value, { req, location, path }) => {
          return req.params?.partnerId || req.query?.partnerId;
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

const updatePartner = checkSchema(
  {
    partnerId: {
      in: ["params", "body"],
      customSanitizer: {
        options: validateRequestUser("partnerId"),
      },
      notEmpty: {
        errorMessage: "partner id is required",
      },
      isMongoId: { errorMessage: "invalid partner id" },
    },
    id: {
      customSanitizer: {
        options: (value, { req, location, path }) => {
          return req.body?.partnerId || req.params?.partnerId;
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

const deletePartner = checkSchema(
  {
    partnerId: {
      in: ["params", "query"],
      optional: true,
      customSanitizer: {
        options: validateRequestUser("partnerId"),
      },
      isMongoId: { errorMessage: "invalid partner id" },
    },
    id: {
      customSanitizer: {
        options: (value, { req, location, path }) => {
          return req.params?.partnerId || req.query?.partnerId;
        },
      },
    },
  },
  ["query"]
);

module.exports = {
  deletePartner,
  getPartner,
  updatePartner,
};
