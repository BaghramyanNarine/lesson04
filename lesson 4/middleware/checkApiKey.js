const HttpError = require("../errors/HttpError");

function checkApiKey(req, res, next) {
  const key = req.headers["x-api-key"];

  if (key !== "books-2024") {
    return next(new HttpError(401, "Нужен правильный ключ x-api-key"));
  }

  next();
}

module.exports = checkApiKey;