const responseIndex = require("./index");
const responseCode = require("./responseCode");

const responseHandler = (req, res, next) => {
  res.success = (data = {}) => {
    res.status(responseCode.success).json(responseIndex.success(data));
  };
  res.failure = (data = {}) => {
    res.status(responseCode.success).json(responseIndex.failure(data));
  };

  res.internalServerError = (data = {}) => {
    res
      .status(responseCode.interServerError)
      .json(responseIndex.interServerError(data));
  };

  res.badRequest = (data = {}) => {
    res
      .status(responseCode.badRequest)
      .json(responseIndex.badRequest(data));
  };

  res.recordNotFound = (data = {}) => {
    res
      .status(responseCode.success)
      .json(responseIndex.recordNotFound(data));
  };

  res.validationError = (data = {}) => {
    res
      .status(responseCode.validationError)
      .json(responseIndex.validationError(data));
  };

  res.unAuthorized = (data = {}) => {
    res
      .status(responseCode.unauthorized)
      .json(responseIndex.unauthorizedAccess(data));
  };

  next();
};

module.exports = responseHandler;
