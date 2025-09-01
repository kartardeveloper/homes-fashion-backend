const { checkSchema } = require("express-validator");

const paginationSchema = require("./pagination");
const sortingSchema = require("./sorting");

const getCategory = checkSchema(
  {
    categoryId: {
      in: ["params", "query"],
      optional: true,
      isMongoId: { errorMessage: "invalid category id" },
    },
    id: {
      customSanitizer: {
        options: (value, { req, location, path }) => {
          return req.params?.categoryId || req.query?.categoryId || value;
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

const createCategory = checkSchema(
  {
    description: { optional: true, trim: true, isString: true },
    title: {
      isString: true,
      trim: true,
      notEmpty: {
        errorMessage: "title is required",
      },
    },
  },
  ["body"]
);

const updateCategory = checkSchema(
  {
    categoryId: {
      in: ["params", "body"],
      notEmpty: {
        errorMessage: "category id is required",
      },
      isMongoId: { errorMessage: "invalid category id" },
    },
    id: {
      customSanitizer: {
        options: (value, { req, location, path }) => {
          return req.body?.categoryId || req.params?.categoryId || value;
        },
      },
    },
    description: { optional: true, trim: true, isString: true },
    title: {
      optional: true,
      isString: true,
      trim: true,
    },
  },
  ["body"]
);

const deleteCategory = checkSchema(
  {
    categoryId: {
      in: ["params", "query"],
      notEmpty: {
        errorMessage: "category id is required",
      },
      isMongoId: { errorMessage: "invalid category id" },
    },
    id: {
      customSanitizer: {
        options: (value, { req, location, path }) => {
          return req.params?.categoryId || req.query?.categoryId || value;
        },
      },
    },
  },
  ["query"]
);

module.exports = {
  createCategory,
  deleteCategory,
  getCategory,
  updateCategory,
};
