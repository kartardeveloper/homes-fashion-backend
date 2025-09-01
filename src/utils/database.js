class QueryBuilder {
  constructor(query) {
    this.query = query;
    this.validFields = Object.keys(this.query.model.schema.paths);
  }

  filter(filters, excludeFilters) {
    excludeFilters = Array.isArray(excludeFilters) ? excludeFilters : null;
    Object.entries(filters).forEach(([filterName, filterValue]) => {
      if (Array.isArray(filterValue) && filterValue.length > 0) {
        if (excludeFilters && excludeFilters.includes(filterName)) {
          return this.query.nin(filterName, filterValue);
        }
        return this.query.in(filterName, filterValue);
      }

      if (typeof filterValue === "string" && filterValue.trim() !== "") {
        if (excludeFilters && excludeFilters.includes(filterName)) {
          return this.query.where(filterName).ne(filterValue);
        }
        return this.query.where(filterName).equals(filterValue);
      }

      // skip falsy values or non-string/non-array types
      return;
    });
    return this;
  }

  search(searchTerm, searchIn) {
    if (!searchTerm || !Array.isArray(searchIn) || searchIn.length === 0) {
      return this;
    }

    const conditions = searchIn.map((fieldName) => ({
      [fieldName]: new RegExp(searchTerm, "i"),
    }));

    this.query.or(conditions);

    return this;
  }

  sort(sortBy, sortDirection) {
    sortDirection = ["asc", "desc"].includes(sortDirection)
      ? sortDirection
      : "desc";

    if (typeof sortBy !== "string" || !this.validFields.includes(sortBy)) {
      // this.query.sort({ updatedAt: sortDirection });
      return this;
    }

    this.query.sort({ [sortBy]: sortDirection });
    return this;
  }

  sanitizePopulate(populateOptions) {
    if (
      (populateOptions instanceof Object &&
        populateOptions.hasOwnProperty("path")) ||
      typeof populateOptions === "string"
    ) {
      return populateOptions;
    }
  }

  paginate({ page = 1, perPage = 20 } = {}) {
    perPage = perPage > 50 ? 50 : perPage;

    const skip = (page - 1) * perPage;
    const clonedQuery = this.query.clone();
    this.query.skip(skip).limit(perPage);

    clonedQuery
      .countDocuments()
      .exec()
      .then((total) => {
        this.paginationData = {
          page,
          perPage,
          total,
          pages: Math.ceil(total / perPage),
          hasNextPage: page * perPage < total,
        };
        return this;
      });
  }

  populate(populateOptions) {
    populateOptions = Array.isArray(populateOptions)
      ? populateOptions
          .map((item) => this.sanitizePopulate(item))
          .filter(Boolean)
      : this.sanitizePopulate(populateOptions);

    if (populateOptions) {
      this.query.populate(populateOptions);
    }
    return this;
  }
}

module.exports = { QueryBuilder };
