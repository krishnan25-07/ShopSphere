import { Link } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";

function Navbar() {
    const { cart } = useContext(CartContext);

    const totalItems = cart.reduce(
        (total, item) => total + item.quantity,
        0
    );

    return (
        <nav className="navbar">
            <div className="logo">
                ShopSphere
            </div>

            <div className="nav-links">
                <Link to="/">Home</Link>
                <Link to="/">Products</Link>
                <Link to="/cart">
                   Cart ({totalItems})
                </Link>
            </div>
        </nav>
    );
}

export default Navbar;
