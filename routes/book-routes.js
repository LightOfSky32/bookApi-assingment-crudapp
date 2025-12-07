//epress routes (what url goes where);

const express = require("express");
const router = express.Router();

const {
    createBooks,
    updateBook,
    deleteBook,
    getSingleBook,
    getBooks,
    searchByTitle,
    searchByGenre,
    searchByAuthor
} = require("../controllers/book-controllers");

router.post("/", createBooks);
router.get("/:id", getSingleBook);
router.get("/", getBooks);
router.put("/:id", updateBook);
router.delete("/:id", deleteBook);
router.get("/search/title/:title", searchByTitle);
router.get("/search/genre/:genre", searchByGenre);
router.get("/search/author/:author", searchByAuthor);
module.exports = router;