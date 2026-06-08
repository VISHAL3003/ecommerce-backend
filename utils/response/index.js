const responseStatus = require("./responseStatus");

module.exports = {
  success: (data = {}) => ({
    status: responseStatus.success,
    message: data.message || "Request was successful",
    data: data.data && Object.keys(data.data).length ? data.data : null,
  }),

  failure: (data = {}) => ({
    status: responseStatus.failure,
    message: data.message || "Request failed",
    data: data.data && Object.keys(data.data).length ? data.data : null,
  }),

  interServerError: (data = {}) => ({
    status: responseStatus.serverError,
    message: data.message || "Internal server error",
    data: data.data && Object.keys(data.data).length ? data.data : null,
  }),

  badRequest: (data = {}) => ({
    status: responseStatus.badRequest,
    message: data.message || "Bad request",
    data: data.data && Object.keys(data.data).length ? data.data : null,
  }),

  recordNotFound: (data = {}) => ({
    status: responseStatus.notFound,
    message: data.message || "Record not found",
    data: data.data && Object.keys(data.data).length ? data.data : null,
  }),

  validationError: (data = {}) => ({
    status: responseStatus.validationError,
    message: data.message || "Validation error",
    data: data.data && Object.keys(data.data).length ? data.data : null,
  }),

  unauthorizedAccess: (data = {}) => ({
    status: responseStatus.unauthorizedAccess,
    message: data.message || "Unauthorized access",
    data: data.data && Object.keys(data.data).length ? data.data : null,
  }),
};
