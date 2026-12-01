
import { NavLink } from "react-router-dom";

function Navbar() {
    return (
        <aside className="sidebar">

            <div className="sidebar-logo">
                <div className="logo-icon">L</div>

                <div>
                    <h2>LIBRARY</h2>
                    <p>Management System</p>
                </div>
            </div>

            <p className="menu-heading">MENU</p>

            <nav className="sidebar-menu">
                <NavLink to="/" end>🏠 Dashboard</NavLink>
                <NavLink to="/books">📚 Show Books</NavLink>
                <NavLink to="/search-book">🔍 Search Book</NavLink>
                <NavLink to="/add-book">➕ Add Book</NavLink>
                <NavLink to="/update-book">✏️ Update Book</NavLink>
                <NavLink to="/delete-book">🗑️ Delete Book</NavLink>
            </nav>

            <div className="sidebar-footer">
                <p>Library Portal</p>
                <span>Manage your library easily.</span>
            </div>

        </aside>
    );
}

export default Navbar;
