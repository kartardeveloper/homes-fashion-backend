const paginationSchema = {
  page: {
    optional: true,
    isNumeric: {
      errorMessage: "page must be a numeric value",
    },
    toInt: true,
  },
  perPage: {
    optional: true,
    isNumeric: {
      errorMessage: "perPage must be a numeric value",
    },
    toInt: true,
  },
};

module.exports = paginationSchema;
