const { ValidationError, UniqueConstraintError } = require("sequelize");
const { errorResponse } = require("../utils/apiResponse");

function notFoundHandler(_req, res) {
  return errorResponse(res, {
    statusCode: 404,
    message: "Route not found."
  });
}

function errorHandler(error, _req, res, _next) {
  if (error.name === "AppError") {
    return errorResponse(res, {
      statusCode: error.statusCode || 400,
      message: error.message,
      errors: error.errors || null
    });
  }

  if (error instanceof UniqueConstraintError) {
    return errorResponse(res, {
      statusCode: 409,
      message: "Unique field already exists.",
      errors: error.errors.map((item) => item.message)
    });
  }

  if (error instanceof ValidationError) {
    return errorResponse(res, {
      statusCode: 422,
      message: "Database validation failed.",
      errors: error.errors.map((item) => item.message)
    });
  }

  console.error(error);
  return errorResponse(res, {
    statusCode: 500,
    message: "Internal server error."
  });
}

module.exports = {
  notFoundHandler,
  errorHandler
};
