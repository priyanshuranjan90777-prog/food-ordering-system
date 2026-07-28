import "./Navbar.css";

function Navbar({ cartCount }) {
    return (
        <nav className="navbar">

            <div className="logo">
                🍕 FoodHub
            </div>

            <ul className="nav-links">
                <li>Home</li>
                <li>Menu</li>
                <li>Cart ({cartCount})</li>
            </ul>

        </nav>
    );
}

export default Navbar;