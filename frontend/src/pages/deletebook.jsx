
import { useState, useEffect } from "react";

function DeleteBook() {

    const [books, setBooks] = useState([]);
    const [selectedBookId, setSelectedBookId] = useState("");
    const [loading, setLoading] = useState(false);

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

    // Find selected book
    const selectedBook = books.find(
        (book) => book._id === selectedBookId
    );

    // Delete selected book
    async function handleDelete(e) {
        e.preventDefault();

        if (!selectedBook) {
            alert("Please select a book");
            return;
        }

        const confirmDelete = window.confirm(
            `Are you sure you want to delete "${selectedBook.title}"?`
        );

        if (!confirmDelete) {
            return;
        }

        setLoading(true);

        try {
            const response = await fetch(
                `http://localhost:5000/books/${selectedBookId}`,
                {
                    method: "DELETE"
                }
            );

            const result = await response.text();

            if (!response.ok) {
                throw new Error(result);
            }

            alert("Book deleted successfully!");

            setSelectedBookId("");
            await fetchBooks();

        } catch (error) {
            alert(error.message);
        } finally {
            setLoading(false);
        }
    }

    return (
        <div>

            <h1>Delete Book</h1>

            <p>
                Select a book from the list to remove it from your library.
            </p>

            <form onSubmit={handleDelete}>

                <h3>Select Book</h3>

                <label>Book Title</label>

                <select
                    value={selectedBookId}
                    onChange={(e) => setSelectedBookId(e.target.value)}
                    required
                >
                    <option value="">-- Select Book Title --</option>

                    {books.map((book) => (
                        <option key={book._id} value={book._id}>
                            {book.title}
                        </option>
                    ))}
                </select>

                {selectedBook && (
                    <>
                        <h3>Selected Book Details</h3>

                        <p><strong>Title:</strong> {selectedBook.title}</p>
                        <p><strong>Author:</strong> {selectedBook.author}</p>
                        <p><strong>Category:</strong> {selectedBook.category}</p>
                        <p><strong>ISBN:</strong> {selectedBook.isbn}</p>
                        <p><strong>Quantity:</strong> {selectedBook.quantity}</p>
                        <p><strong>Available:</strong> {selectedBook.available}</p>

                        <button
                            type="submit"
                            disabled={loading}
                            style={{ background: "#dc3545" }}
                        >
                            {loading ? "Deleting..." : "Delete Book"}
                        </button>
                    </>
                )}

                {books.length === 0 && (
                    <p>No books available to delete.</p>
                )}

            </form>

        </div>
    );
}

export default DeleteBook;
