
const mongoose = require("mongoose");

// Create Book Schema
const bookSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },

    author: {
        type: String,
        required: true
    },

    category: {
        type: String,
        required: true
    },

    isbn: {
        type: String,
        required: true,
        unique: true
    },

    quantity: {
        type: Number,
        required: true,
        min: 0
    },

    available: {
        type: Number,
        required: true,
        min: 0
    }
});

// Create Book Model
const Book = mongoose.model("Book", bookSchema);

// Export Model
module.exports = Book;
