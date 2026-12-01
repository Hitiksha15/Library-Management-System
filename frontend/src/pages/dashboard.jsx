
import { useState, useEffect } from "react";

function Dashboard() {

    const [books, setBooks] = useState([]);
    const [loading, setLoading] = useState(true);

    // Fetch books from backend
    async function fetchBooks() {
        try {
            const response = await fetch("http://localhost:5000/books");

            if (!response.ok) {
                throw new Error("Unable to fetch books");
            }

            const data = await response.json();
            setBooks(data);

        } catch (error) {
            alert("Unable to load dashboard data");
        } finally {
            setLoading(false);
        }
    }

    // Load data when dashboard opens
    useEffect(() => {
        fetchBooks();
    }, []);

    // Calculate statistics
    const totalBooks = books.length;

    const totalQuantity = books.reduce(
        (total, book) => total + Number(book.quantity), 0
    );

    const totalAvailable = books.reduce(
        (total, book) => total + Number(book.available), 0
    );

    const totalIssued = totalQuantity - totalAvailable;

    // Show latest five books
    const recentBooks = [...books].reverse().slice(0, 5);

    return (
        <div className="dashboard-container">

            {/* Welcome Section */}
            <div className="dashboard-welcome">
                <div>
                    <h1>Welcome to Library Management System</h1>
                    <p>
                        Manage your library books and keep track of
                        your collection in one place.
                    </p>
                </div>

                <div className="welcome-icon">📚</div>
            </div>

            {/* Statistics */}
            <h2>Library Overview</h2>

            {loading ? (
                <p>Loading statistics...</p>
            ) : (
                <div className="stats-container">

                    <div className="stat-card">
                        <div className="stat-top">
                            <span>Total Book Records</span>
                            <span className="stat-icon blue">📚</span>
                        </div>
                        <h2>{totalBooks}</h2>
                        <p>Different books in library</p>
                    </div>

                    <div className="stat-card">
                        <div className="stat-top">
                            <span>Total Book Quantity</span>
                            <span className="stat-icon purple">📖</span>
                        </div>
                        <h2>{totalQuantity}</h2>
                        <p>Total copies of all books</p>
                    </div>

                    <div className="stat-card">
                        <div className="stat-top">
                            <span>Available Books</span>
                            <span className="stat-icon green">✓</span>
                        </div>
                        <h2>{totalAvailable}</h2>
                        <p>Copies currently available</p>
                    </div>

                </div>
            )}

            {/* Issued Book Information */}
            {!loading && (
                <div className="issued-info">
                    <div>
                        <h3>Book Availability Summary</h3>
                        <p>Overview of your library collection</p>
                    </div>

                    <div className="issued-number">
                        <span>{totalIssued}</span>
                        <p>Issued / Unavailable Copies</p>
                    </div>
                </div>
            )}

            {/* Recent Books */}
            <div className="recent-section">

                <div className="recent-heading">
                    <div>
                        <h2>Recent Books</h2>
                        <p>Recently added books in your library</p>
                    </div>
                </div>

                {loading ? (
                    <p>Loading books...</p>
                ) : recentBooks.length === 0 ? (
                    <p>No books available.</p>
                ) : (
                    <div className="table-container">

                        <table className="books-table">

                            <thead>
                                <tr>
                                    <th>No.</th>
                                    <th>Book Title</th>
                                    <th>Author</th>
                                    <th>Category</th>
                                    <th>Available</th>
                                    <th>Status</th>
                                </tr>
                            </thead>

                            <tbody>
                                {recentBooks.map((book, index) => (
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

        </div>
    );
}

export default Dashboard;
