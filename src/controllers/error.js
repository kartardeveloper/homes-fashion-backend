const {
  TokenExpiredError,
  JsonWebTokenError,
  NotBeforeError,
} = require("jsonwebtoken");

const logger = require("./../logger");

const dynamicErrorHandling = function (errorObject) {
  // handle jwt errors
  const jwtErrors = [TokenExpiredError, JsonWebTokenError, NotBeforeError];
  if (
    jwtErrors.some((error) => {
      return errorObject instanceof error;
    })
  ) {
    errorObject.statusCode = 401;
    errorObject.status = "fail";
  }

  // handle mongoose errors
  if (errorObject.code === 11000) {
    const fieldName = Object.keys(errorObject.keyValue)[0];
    const fieldValue = errorObject.keyValue[fieldName];
    errorObject.statusCode = 400;
    errorObject.status = "fail";
    errorObject.message = `${fieldName} with '${fieldValue}' value already exists`;
  }

  return errorObject;
};

const errorHandler = function (error, request, response, next) {
  logger.error(error.stack);

  error.statusCode = error.statusCode || 500;
  error.message = error.message || "something went wrong";
  error.status = error.status || "error";

  dynamicErrorHandling(error);

  response
    .status(error.statusCode)
    .json({ status: error.status, message: error.message });
};

module.exports = errorHandler;
