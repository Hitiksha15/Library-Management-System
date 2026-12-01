
import { useState, useEffect } from "react";

function UpdateBook() {

    const [books, setBooks] = useState([]);
    const [selectedBookId, setSelectedBookId] = useState("");
    const [book, setBook] = useState(null);

    // Fetch all books
    async function fetchBooks() {
        try {
            const response = await fetch("http://localhost:5000/books");

            if (!response.ok) {
                throw new Error("Unable to fetch books");
            }

            const data = await response.json();
            setBooks(data);

        } catch (error) {
            alert(error.message);
        }
    }

    // Load books when page opens
    useEffect(() => {
        fetchBooks();
    }, []);

    // Select book from dropdown
    function handleSelect(e) {
        const id = e.target.value;

        setSelectedBookId(id);

        const selectedBook = books.find(
            (item) => item._id === id
        );

        setBook(selectedBook ? { ...selectedBook } : null);
    }

    // Handle input changes
    function handleChange(e) {
        setBook({
            ...book,
            [e.target.name]: e.target.value
        });
    }

    // Update book details
    async function handleUpdate(e) {
        e.preventDefault();

        if (Number(book.available) > Number(book.quantity)) {
            alert("Available books cannot be greater than total quantity!");
            return;
        }

        try {
            const response = await fetch(
                `http://localhost:5000/books/${book._id}`,
                {
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        ...book,
                        quantity: Number(book.quantity),
                        available: Number(book.available)
                    })
                }
            );

            const result = await response.json();

            if (!response.ok) {
                throw new Error("Unable to update book");
            }

            alert("Book updated successfully!");

            setBook(null);
            setSelectedBookId("");

            fetchBooks();

        } catch (error) {
            alert(error.message);
        }
    }

    return (
        <div>

            <h1>Update Book</h1>

            <p>
                Select a book and edit its details.
            </p>

            <form onSubmit={handleUpdate}>

                <h3>Select Book</h3>

                <label>Book Title</label>

                <select
                    value={selectedBookId}
                    onChange={handleSelect}
                    required
                >
                    <option value="">-- Select Book Title --</option>

                    {books.map((item) => (
                        <option key={item._id} value={item._id}>
                            {item.title}
                        </option>
                    ))}
                </select>

                {book && (
                    <>
                        <h3>Edit Book Information</h3>

                        <label>Book Title</label>
                        <input
                            type="text"
                            name="title"
                            value={book.title}
                            onChange={handleChange}
                            required
                        />

                        <label>Author Name</label>
                        <input
                            type="text"
                            name="author"
                            value={book.author}
                            onChange={handleChange}
                            required
                        />

                        <label>Category</label>
                        <input
                            type="text"
                            name="category"
                            value={book.category}
                            onChange={handleChange}
                            required
                        />

                        <label>ISBN Number</label>
                        <input
                            type="text"
                            name="isbn"
                            value={book.isbn}
                            onChange={handleChange}
                            required
                        />

                        <label>Total Quantity</label>
                        <input
                            type="number"
                            name="quantity"
                            value={book.quantity}
                            onChange={handleChange}
                            min="0"
                            required
                        />

                        <label>Available Books</label>
                        <input
                            type="number"
                            name="available"
                            value={book.available}
                            onChange={handleChange}
                            min="0"
                            required
                        />

                        <br />

                        <button type="submit">
                            Update Book
                        </button>
                    </>
                )}

            </form>

        </div>
    );
}

export default UpdateBook;
