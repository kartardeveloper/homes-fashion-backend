const sortingSchema = {
  sortBy: {
    isString: true,
    trim: true,
    optional: true,
  },
  sortDir: {
    isString: true,
    trim: true,
    isIn: {
      options: [["asc", "desc", null]],
      errorMessage: "invalid sort direction",
    },
    optional: true,
  },
};

module.exports = sortingSchema;
