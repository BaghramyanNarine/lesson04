const express = require("express");

const logger = require("./middleware/logger");
const errorHandler = require("./middleware/errorHandler");
const HttpError = require("./errors/HttpError");
const booksRouter = require("./routes/books");

const app = express();
const PORT = 3000;

// logger — выше всех маршрутов
app.use(logger);

// глобальный парсер JSON
app.use(express.json());

// роутер книг
app.use("/api/books", booksRouter);

// Учебный маршрут: искусственная ошибка (выше обработчика 404!)
app.get("/api/crash", (req, res) => {
  throw new Error("Учебная ошибка для проверки errorHandler");
});

// 404 для неизвестных адресов
app.use((req, res, next) => {
  next(new HttpError(404, "Маршрут не найден"));
});

// errorHandler — самым последним
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Сервер запущен на http://localhost:${PORT}`);
});