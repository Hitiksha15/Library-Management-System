
import { useState } from "react";

function SearchBook() {

    const [title, setTitle] = useState("");
    const [book, setBook] = useState(null);
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    async function handleSearch(e) {
        e.preventDefault();

        if (!title.trim()) {
            setMessage("Please enter a book title.");
            setBook(null);
            return;
        }

        setLoading(true);
        setBook(null);
        setMessage("");

        try {
            const response = await fetch("http://localhost:5000/books");

            if (!response.ok) {
                throw new Error("Unable to fetch books.");
            }

            const books = await response.json();

            const foundBook = books.find(
                (item) =>
                    item.title.toLowerCase() === title.trim().toLowerCase()
            );

            if (foundBook) {
                setBook(foundBook);
            } else {
                setMessage("No book found with this title.");
            }

        } catch (error) {
            setMessage(error.message || "Unable to connect to server.");
        } finally {
            setLoading(false);
        }
    }

    return (
        <div>

            <h1>Search Book</h1>

            <p>
                Find a book in your library by entering its title.
            </p>

            <form onSubmit={handleSearch}>

                <h3>Search Book Details</h3>

                <label>Book Title</label>

                <input
                    type="text"
                    placeholder="Enter book title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                />

                <br />

                <button type="submit" disabled={loading}>
                    {loading ? "Searching..." : "Search Book"}
                </button>

            </form>

            {message && (
                <p style={{ color: "#d64545", marginTop: "20px" }}>
                    {message}
                </p>
            )}

            {book && (
                <div>
                    <h2>Search Result</h2>

                    <table>
                        <thead>
                            <tr>
                                <th>Title</th>
                                <th>Author</th>
                                <th>Category</th>
                                <th>ISBN</th>
                                <th>Quantity</th>
                                <th>Available</th>
                            </tr>
                        </thead>

                        <tbody>
                            <tr>
                                <td>{book.title}</td>
                                <td>{book.author}</td>
                                <td>{book.category}</td>
                                <td>{book.isbn}</td>
                                <td>{book.quantity}</td>
                                <td>{book.available}</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            )}

        </div>
    );
}

export default SearchBook;
