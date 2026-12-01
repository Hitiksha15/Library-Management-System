
require("dotenv").config();

const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const Book = require("./models/book");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Home route
app.get("/", (req, res) => {
    res.send("Library Management System Backend is Running!");
});

// 1. GET - Display all books
app.get("/books", async (req, res) => {
    try {
        const books = await Book.find();
        res.json(books);
    } catch (error) {
        res.status(500).send("Error fetching books");
    }
});

// 2. GET - Display book by ID
app.get("/books/:id", async (req, res) => {
    try {
        const book = await Book.findById(req.params.id);

        if (!book) {
            return res.status(404).send("Book not found");
        }

        res.json(book);
    } catch (error) {
        res.status(400).send("Invalid Book ID");
    }
});

// 3. POST - Add new book
app.post("/books", async (req, res) => {
    try {
        const { title, author, category, isbn, quantity, available } = req.body || {};

        if (!title || !author || !category || !isbn ||
            quantity === undefined || available === undefined) {
            return res.status(400).send("All fields are required");
        }

        const book = new Book({
            title,
            author,
            category,
            isbn,
            quantity,
            available
        });

        await book.save();

        res.status(201).json(book);

    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).send("ISBN already exists");
        }

        res.status(400).send(error.message);
    }
});

// 4. PUT - Update book
app.put("/books/:id", async (req, res) => {
    try {
        const book = await Book.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!book) {
            return res.status(404).send("Book not found");
        }

        res.json(book);

    } catch (error) {
        res.status(400).send("Invalid Book ID or data");
    }
});

// 5. DELETE - Delete book
app.delete("/books/:id", async (req, res) => {
    try {
        const book = await Book.findByIdAndDelete(req.params.id);

        if (!book) {
            return res.status(404).send("Book not found");
        }

        res.send("Book deleted successfully");

    } catch (error) {
        res.status(400).send("Invalid Book ID");
    }
});

// Connect MongoDB and start server
async function startServer() {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        console.log("MongoDB connected successfully!");

        const PORT = process.env.PORT || 5000;

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
            console.log(`http://localhost:${PORT}/`);
        });

    } catch (error) {
        console.log("Database connection failed:", error.message);
    }
}

startServer();
