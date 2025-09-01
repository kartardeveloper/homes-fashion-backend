const { checkSchema } = require("express-validator");

const paginationSchema = require("./pagination");
const sortingSchema = require("./sorting");

const getCollection = checkSchema(
  {
    collectionId: {
      in: ["params", "query"],
      optional: true,
      isMongoId: { errorMessage: "invalid collection id" },
    },
    id: {
      customSanitizer: {
        options: (value, { req, location, path }) => {
          return req.params?.collectionId || req.query?.collectionId || value;
        },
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

const createCollection = checkSchema(
  {
    title: {
      isString: true,
      trim: true,
      notEmpty: {
        errorMessage: "title is required",
      },
    },
    description: { optional: true, trim: true, isString: true },
    featuredImage: {
      optional: true,
      isMongoId: { errorMessage: "invalid media id" },
    },
    products: {
      optional: true,
      isArray: true,
    },
    "products.*": {
      optional: true,
      isMongoId: { errorMessage: "invalid product id" },
    },
  },
  ["body"]
);
const updateCollection = checkSchema(
  {
    collectionId: {
      in: ["params", "body"],
      notEmpty: {
        errorMessage: "collection id is required",
      },
      isMongoId: { errorMessage: "invalid collection id" },
    },
    id: {
      customSanitizer: {
        options: (value, { req, location, path }) => {
          return req.body?.collectionId || req.params?.collectionId || value;
        },
      },
    },
    title: {
      optional: true,
      isString: true,
      trim: true,
    },
    detach: {
      optional: true,
      isBoolean: {
        options: { loose: false },
        errorMessage: "detach must be a boolean",
      },
    },
    description: { optional: true, trim: true, isString: true },
    featuredImage: {
      optional: true,
      isMongoId: { errorMessage: "invalid media id" },
    },
    products: {
      optional: true,
      isArray: true,
    },
    "products.*": {
      optional: true,
      isMongoId: { errorMessage: "invalid product id" },
    },
  },
  ["body"]
);

const deleteCollection = checkSchema(
  {
    collectionId: {
      in: ["params", "query"],
      notEmpty: {
        errorMessage: "collection id is required",
      },
      isMongoId: { errorMessage: "invalid collection id" },
    },
    id: {
      customSanitizer: {
        options: (value, { req, location, path }) => {
          return req.params?.collectionId || req.query?.collectionId || value;
        },
      },
    },
  },
  ["query"]
);

module.exports = {
  createCollection,
  deleteCollection,
  getCollection,
  updateCollection,
};
