
import { useState } from "react";

function AddBook() {

    const [book, setBook] = useState({
        title: "",
        author: "",
        category: "",
        isbn: "",
        quantity: "",
        available: ""
    });

    function handleChange(e) {
        setBook({
            ...book,
            [e.target.name]: e.target.value
        });
    }

    async function handleSubmit(e) {
        e.preventDefault();

        // Check available quantity
        if (Number(book.available) > Number(book.quantity)) {
            alert("Available books cannot be greater than total quantity!");
            return;
        }

        try {
            const response = await fetch("http://localhost:5000/books", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    ...book,
                    quantity: Number(book.quantity),
                    available: Number(book.available)
                })
            });

            const result = await response.text();

            if (!response.ok) {
                throw new Error(result);
            }

            alert("Book added successfully!");

            setBook({
                title: "",
                author: "",
                category: "",
                isbn: "",
                quantity: "",
                available: ""
            });

        } catch (error) {
            alert(error.message || "Unable to connect to server");
        }
    }

    return (
        <div className="page-container">

            <h1>Add New Book</h1>
            <p className="page-description">
                Enter the book details below to add a new book to your library.
            </p>

            <form onSubmit={handleSubmit}>

                <h3>Book Information</h3>

                <label>Book Title</label>
                <input
                    type="text"
                    name="title"
                    placeholder="Enter book title"
                    value={book.title}
                    onChange={handleChange}
                    required
                />

                <label>Author Name</label>
                <input
                    type="text"
                    name="author"
                    placeholder="Enter author name"
                    value={book.author}
                    onChange={handleChange}
                    required
                />

                <label>Category</label>
                <input
                    type="text"
                    name="category"
                    placeholder="Enter book category"
                    value={book.category}
                    onChange={handleChange}
                    required
                />

                <label>ISBN Number</label>
                <input
                    type="text"
                    name="isbn"
                    placeholder="Enter ISBN number"
                    value={book.isbn}
                    onChange={handleChange}
                    required
                />

                <label>Total Quantity</label>
                <input
                    type="number"
                    name="quantity"
                    placeholder="Enter total quantity"
                    value={book.quantity}
                    onChange={handleChange}
                    min="0"
                    required
                />

                <label>Available Books</label>
                <input
                    type="number"
                    name="available"
                    placeholder="Enter available quantity"
                    value={book.available}
                    onChange={handleChange}
                    min="0"
                    required
                />

                <br />

                <button type="submit">Add Book</button>

            </form>

        </div>
    );
}

export default AddBook;
