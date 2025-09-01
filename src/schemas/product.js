const { checkSchema } = require("express-validator");

const paginationSchema = require("./pagination");
const { ProductStatus } = require("./../models/constants");
const sortingSchema = require("./sorting");

const getProduct = checkSchema(
  {
    productId: {
      in: ["params", "query"],
      optional: true,
      isMongoId: { errorMessage: "invalid product id" },
    },
    id: {
      customSanitizer: {
        options: (value, { req, location, path }) => {
          return req.params?.productId || req.query?.productId || value;
        },
      },
    },
    available: {
      optional: true,
      isBoolean: {
        options: { loose: false },
        errorMessage: "available must be a boolean",
      },
    },
    collectionId: {
      in: ["params", "query"],
      optional: true,
      toArray: true,
    },
    "collectionId.*": {
      isMongoId: { errorMessage: "invalid collection id" },
    },
    collections: {
      customSanitizer: {
        options: (value, { req, location, path }) => {
          return req.query?.collectionId || req.params?.collectionId || value;
        },
      },
    },
    categoryId: {
      in: ["params", "query"],
      optional: true,
      isMongoId: { errorMessage: "invalid category id" },
    },
    category: {
      customSanitizer: {
        options: (value, { req, location, path }) => {
          return req.query?.categoryId || req.params?.categoryId || value;
        },
      },
    },
    exclude: {
      toArray: true,
      customSanitizer: {
        options: (value, { req, location, path }) => {
          if (value.includes("collectionId")) {
            return ["collections"];
          }
          return value;
        },
      },
    },
    search: {
      optional: true,
      isString: true,
      trim: true,
    },
    status: {
      optional: true,
      isString: true,
      trim: true,
      isIn: {
        options: [["all", ...Object.values(ProductStatus)]],
        errorMessage: "invalid product status",
      },
      customSanitizer: {
        options: (value, { req, location, path }) => {
          return value === "all" ? Object.values(ProductStatus) : value;
        },
      },
    },
    tags: { optional: true, toArray: true },
    "tags.*": { optional: true, isString: true, trim: true },
    ...paginationSchema,
    ...sortingSchema,
  },
  ["query"]
);

const createProduct = checkSchema(
  {
    categoryId: {
      in: ["params", "body"],
      optional: true,
      isMongoId: { errorMessage: "invalid category id" },
    },
    category: {
      customSanitizer: {
        options: (value, { req, location, path }) => {
          return req.body?.categoryId || req.params?.categoryId || value;
        },
      },
    },
    collectionId: {
      in: ["params", "body"],
      notEmpty: { errorMessage: "collection/s id/s required" },
      toArray: true,
    },
    "collectionId.*": {
      optional: true,
      isMongoId: { errorMessage: "invalid collection id" },
    },
    collections: {
      customSanitizer: {
        options: (value, { req, location, path }) => {
          return req.body?.collectionId || req.params?.collectionId || value;
        },
      },
    },
    available: {
      optional: true,
      isBoolean: {
        options: { loose: false },
        errorMessage: "available must be a boolean",
      },
    },
    description: { optional: true, trim: true, isString: true },
    featuredImage: {
      optional: true,
      isMongoId: { errorMessage: "invalid media id" },
    },
    media: { optional: true, toArray: true },
    "media.*": {
      optional: true,
      isMongoId: { errorMessage: "invalid media id" },
    },
    price: {
      notEmpty: { errorMessage: "price is required" },
      isNumeric: {
        errorMessage: "price must be a numeric value",
      },
      toFloat: true,
    },
    priceCompare: {
      optional: true,
      isNumeric: {
        errorMessage: "priceCompare must be a numeric value",
      },
      toFloat: true,
    },
    tags: { optional: true, toArray: true },
    "tags.*": { optional: true, isString: true, trim: true },
    title: {
      isString: true,
      trim: true,
      notEmpty: {
        errorMessage: "title is required",
      },
    },
    status: {
      optional: true,
      isString: true,
      trim: true,
      isIn: {
        options: [Object.values(ProductStatus)],
        errorMessage: "invalid product status",
      },
    },
  },
  ["body"]
);

const updateProduct = checkSchema(
  {
    productId: {
      in: ["params", "body"],
      notEmpty: {
        errorMessage: "product id is required",
      },
      isMongoId: { errorMessage: "invalid product id" },
    },
    id: {
      customSanitizer: {
        options: (value, { req, location, path }) => {
          return req.params?.productId || req.query?.productId || value;
        },
      },
    },
    category: {
      optional: true,
      isMongoId: { errorMessage: "invalid category id" },
    },
    collectionId: {
      in: ["params", "body"],
      optional: true,
      toArray: true,
    },
    "collectionId.*": {
      optional: true,
      isMongoId: { errorMessage: "invalid collection id" },
    },
    collections: {
      customSanitizer: {
        options: (value, { req, location, path }) => {
          return req.body?.collectionId || req.params?.collectionId || value;
        },
      },
    },
    available: {
      optional: true,
      isBoolean: {
        options: { loose: false },
        errorMessage: "available must be a boolean",
      },
    },
    description: { optional: true, trim: true, isString: true },
    featuredImage: {
      optional: true,
      isMongoId: { errorMessage: "invalid media id" },
    },
    media: { optional: true, toArray: true },
    "media.*": {
      optional: true,
      isMongoId: { errorMessage: "invalid media id" },
    },
    price: {
      optional: true,
      isNumeric: {
        errorMessage: "price must be a numeric value",
      },
      toFloat: true,
    },
    priceCompare: {
      optional: true,
      isNumeric: {
        errorMessage: "priceCompare must be a numeric value",
      },
      toFloat: true,
    },
    status: {
      optional: true,
      isString: true,
      trim: true,
      isIn: {
        options: [Object.values(ProductStatus)],
        errorMessage: "invalid product status",
      },
    },
    tags: { optional: true, toArray: true },
    "tags.*": { optional: true, isString: true, trim: true },
    title: {
      optional: true,
      isString: true,
      trim: true,
    },
  },
  ["body"]
);

const deleteProduct = checkSchema(
  {
    productId: {
      in: ["params", "query"],
      notEmpty: {
        errorMessage: "product id is required",
      },
      isMongoId: { errorMessage: "invalid product id" },
    },
    id: {
      customSanitizer: {
        options: (value, { req, location, path }) => {
          return req.params?.productId || req.query?.productId || value;
        },
      },
    },
    collectionId: {
      in: ["params", "query"],
      optional: true,
      isArray: true,
    },
    "collectionId.*": {
      optional: true,
      isMongoId: { errorMessage: "invalid collection id" },
    },
    collections: {
      customSanitizer: {
        options: (value, { req, location, path }) => {
          return req.body?.collectionId || req.params?.collectionId || value;
        },
      },
    },
  },
  ["query"]
);

module.exports = { createProduct, deleteProduct, getProduct, updateProduct };
