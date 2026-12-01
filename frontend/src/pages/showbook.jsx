
import { useState, useEffect } from "react";

function Books() {

    const [books, setBooks] = useState([]);
    const [loading, setLoading] = useState(true);

    async function fetchBooks() {
        try {
            const response = await fetch("http://localhost:5000/books");

            if (!response.ok) {
                throw new Error("Failed to fetch books");
            }

            const data = await response.json();
            setBooks(data);

        } catch (error) {
            alert("Unable to fetch books");
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        fetchBooks();
    }, []);

    return (
        <div className="page-container">

            <div className="page-header">
                <div>
                    <h1>All Books</h1>
                    <p className="page-description">
                        View and manage all books available in your library.
                    </p>
                </div>

                <div className="book-count">
                    Total Books: {books.length}
                </div>
            </div>

            {loading ? (
                <div className="empty-message">
                    Loading books...
                </div>
            ) : books.length === 0 ? (
                <div className="empty-message">
                    <h3>No Books Found</h3>
                    <p>Your library does not have any books yet.</p>
                </div>
            ) : (

                <div className="table-container">

                    <table className="books-table">

                        <thead>
                            <tr>
                                <th>No.</th>
                                <th>Book Title</th>
                                <th>Author</th>
                                <th>Category</th>
                                <th>ISBN</th>
                                <th>Quantity</th>
                                <th>Available</th>
                                <th>Status</th>
                            </tr>
                        </thead>

                        <tbody>
                            {books.map((book, index) => (
                                <tr key={book._id}>
                                    <td>{index + 1}</td>
                                    <td className="book-title">
                                        {book.title}
                                    </td>
                                    <td>{book.author}</td>
                                    <td>
                                        <span className="category-badge">
                                            {book.category}
                                        </span>
                                    </td>
                                    <td>{book.isbn}</td>
                                    <td>{book.quantity}</td>
                                    <td>{book.available}</td>
                                    <td>
                                        <span className={
                                            book.available > 0
                                                ? "status-available"
                                                : "status-unavailable"
                                        }>
                                            {book.available > 0
                                                ? "Available"
                                                : "Out of Stock"}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>

                    </table>

                </div>
            )}

        </div>
    );
}

export default Books;
