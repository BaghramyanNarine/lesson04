const HttpError = require("../errors/HttpError");

function errorHandler(err, req, res, next) {
  // Сломанный JSON от express.json()
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ error: "Некорректный JSON" });
  }

  // Наша HttpError
  if (err instanceof HttpError) {
    return res.status(err.status).json({ error: err.message });
  }

  // Любая другая ошибка
  console.error(err);
  res.status(500).json({ error: "Внутренняя ошибка сервера" });
}

module.exports = errorHandler;