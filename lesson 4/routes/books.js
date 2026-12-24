const express = require("express");
const router = express.Router();

const HttpError = require("../errors/HttpError");

const checkApiKey = require("../middleware/checkApiKey");
const requireJson = require("../middleware/requireJson");   // ← добавить сюда

// Массив книг и счётчик перенесены из app.js
let books = [
  { id: 1, title: "Война и мир", author: "Лев Толстой", year: 1869 },
  { id: 2, title: "Преступление и наказание", author: "Фёдор Достоевский", year: 1866 },
  { id: 3, title: "Мастер и Маргарита", author: "Михаил Булгаков", year: 1967 },
];
let nextId = 4;

// ---------- Middleware ----------

// C4. Поиск книги по id
function findBook(req, res, next) {
  const id = Number(req.params.id);
  const book = books.find((b) => b.id === id);

  if (!book) {
    return next(new HttpError(404, "Книга не найдена"));
  }

  req.book = book;
  next();
}

// C5. Проверка данных книги
function validateBook(req, res, next) {
  const { title, author, year } = req.body || {};

  if (typeof title !== "string" || title.trim() === "") {
    return next(new HttpError(400, "Поле title обязательно"));
  }
  if (typeof author !== "string" || author.trim() === "") {
    return next(new HttpError(400, "Поле author обязательно"));
  }
  if (typeof year !== "number" || Number.isNaN(year)) {
    return next(new HttpError(400, "Поле year должно быть числом"));
  }
  if (year > new Date().getFullYear()) {
    return next(new HttpError(400, "Год не может быть больше текущего"));
  }

  next();
}

// ---------- Маршруты ----------

// GET /api/books — список (без middleware)
router.get("/", (req, res) => {
  res.json(books);
});

// GET /api/books/stats — статистика (ВАЖНО: выше /:id)
router.get("/stats", (req, res) => {
  const total = books.length;
  const oldest = books.reduce(
    (min, b) => (b.year < min ? b.year : min),
    books.length ? books[0].year : null
  );
  const newest = books.reduce(
    (max, b) => (b.year > max ? b.year : max),
    books.length ? books[0].year : null
  );
  res.json({ total, oldest, newest });
});

// GET /api/books/:id — одна книга (findBook)
router.get("/:id", findBook, (req, res) => {
  res.json(req.book);
});

// POST /api/books — создание (checkApiKey, validateBook)
router.post("/", checkApiKey, validateBook, (req, res) => {
  const { title, author, year } = req.body;
  const book = { id: nextId++, title, author, year };
  books.push(book);
  res.status(201).json(book);
});

router.put("/:id", checkApiKey, findBook, validateBook, (req, res) => {
  const { title, author, year } = req.body;
  req.book.title = title;
  req.book.author = author;
  req.book.year = year;
  res.json(req.book);
});

// DELETE /api/books/:id — удаление (checkApiKey, findBook)
router.delete("/:id", checkApiKey, findBook, (req, res) => {
  const index = books.indexOf(req.book);
  books.splice(index, 1);
  res.status(204).end();
});

// Импорт checkApiKey (см. C3)
const checkApiKey = require("../middleware/checkApiKey");

module.exports = router;