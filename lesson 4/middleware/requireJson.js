const HttpError = require("../errors/HttpError");

function requireJson(req, res, next) {
  const contentType = req.headers["content-type"] || "";

  if (!contentType.includes("application/json")) {
    return next(
      new HttpError(415, "Нужен Content-Type: application/json")
    );
  }

  next();
}

module.exports = requireJson;