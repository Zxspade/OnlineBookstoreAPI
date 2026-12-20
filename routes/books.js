
const express = require("express");
const router = express.Router();
const Book = require("../models/Book");

// GET all books + Search + Pagination
router.get("/", async (req, res, next) => {
    try {
        const { author, genre } = req.query;

        const page = Math.max(1, parseInt(req.query.page) || 1);
        const limit = Math.min(100, Math.max(1, parseInt(req.query.limit) || 10));

        const filter = {};

        if (author) {
            filter.author = { $regex: author, $options: "i" };
        }

        if (genre) {
            filter.genre = { $regex: genre, $options: "i" };
        }

        const books = await Book.find(filter)
            .skip((page - 1) * limit)
            .limit(limit);

        const totalBooks = await Book.countDocuments(filter);

        res.status(200).json({
            success: true,
            page,
            limit,
            totalBooks,
            totalPages: Math.ceil(totalBooks / limit),
            books
        });

    } catch (error) {
        next(error);
    }
});

// GET single book by ID
router.get("/:id", async (req, res, next) => {
    try {
        if (!/^[0-9a-fA-F]{24}$/.test(req.params.id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid book ID"
            });
        }

        const book = await Book.findById(req.params.id);

        if (!book) {
            return res.status(404).json({
                success: false,
                message: "Book not found"
            });
        }

        res.status(200).json({
            success: true,
            book
        });

    } catch (error) {
        next(error);
    }
});

// POST add a new book
router.post("/", async (req, res, next) => {
    try {
        const { title, author, price } = req.body;

        if (!title || !author || price === undefined ||
            price === null || price === "") {
            return res.status(400).json({
                success: false,
                message: "Title, author and price are required"
            });
        }

        const book = await Book.create(req.body);

        res.status(201).json({
            success: true,
            message: "Book added successfully",
            book
        });

    } catch (error) {
        next(error);
    }
});

// PUT update a book
router.put("/:id", async (req, res, next) => {
    try {
        if (!/^[0-9a-fA-F]{24}$/.test(req.params.id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid book ID"
            });
        }

        const { title, author, price } = req.body;

        if (!title || !author || price === undefined ||
            price === null || price === "") {
            return res.status(400).json({
                success: false,
                message: "Title, author and price are required"
            });
        }

        const book = await Book.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true,
                overwrite: false
            }
        );

        if (!book) {
            return res.status(404).json({
                success: false,
                message: "Book not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Book updated successfully",
            book
        });

    } catch (error) {
        next(error);
    }
});

// DELETE a book
router.delete("/:id", async (req, res, next) => {
    try {
        if (!/^[0-9a-fA-F]{24}$/.test(req.params.id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid book ID"
            });
        }

        const book = await Book.findByIdAndDelete(req.params.id);

        if (!book) {
            return res.status(404).json({
                success: false,
                message: "Book not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Book deleted successfully"
        });

    } catch (error) {
        next(error);
    }
});

module.exports = router;
