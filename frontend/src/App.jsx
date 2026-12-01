
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";

import Dashboard from "./pages/dashboard";
import Books from "./pages/showbook";
import SearchBook from "./pages/searchbook";
import AddBook from "./pages/addbook";
import UpdateBook from "./pages/updatebook";
import DeleteBook from "./pages/deletebook";

import "./App.css";

function App() {
    return (
        <BrowserRouter>
            <div className="app-layout">

                <Navbar />

                <main className="main-content">
                    <Routes>
                        <Route path="/" element={<Dashboard />} />
                        <Route path="/books" element={<Books />} />
                        <Route path="/search-book" element={<SearchBook />} />
                        <Route path="/add-book" element={<AddBook />} />
                        <Route path="/update-book" element={<UpdateBook />} />
                        <Route path="/delete-book" element={<DeleteBook />} />
                    </Routes>
                </main>

            </div>
        </BrowserRouter>
    );
}

export default App;
