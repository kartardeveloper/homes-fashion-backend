const { matchedData, validationResult } = require("express-validator");

const ApiError = require("./error");

const validateRequestSchema = function (request) {
  const result = validationResult(request);
  if (!result.isEmpty()) {
    throw new ApiError(400, result.array({ onlyFirstError: true })[0].msg);
    // throw new ApiError(400, result.array());
  }
};

const getValidatedData = function (request) {
  validateRequestSchema(request);
  return matchedData(request, {
    includeOptionals: false,
    onlyValidData: true,
  });
};

module.exports = { getValidatedData };
