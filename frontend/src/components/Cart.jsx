
import { useContext } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";

function Cart() {
    const { cart, setCart } = useContext(CartContext);

    const increaseQuantity = (id) => {
        const product = cart.find((item) => item._id === id);

        if (product.quantity >= product.stock) {
            alert("Sorry! No more stock available.");
            return;
        }

        setCart(
            cart.map((item) =>
                item._id === id
                    ? { ...item, quantity: item.quantity + 1 }
                    : item
            )
        );
    };

    const decreaseQuantity = (id) => {
        setCart(
            cart.map((item) =>
                item._id === id
                    ? { ...item, quantity: item.quantity - 1 }
                    : item
            )
        );
    };

    const removeFromCart = (id) => {
        setCart(
            cart.filter((item) => item._id !== id)
        );
    };

    const totalPrice = cart.reduce(
        (total, item) => total + item.price * item.quantity,
        0
    );

    return (
        <div className="cart-page">

            <h2 className="cart-heading">Shopping Cart</h2>

            {cart.length === 0 ? (
                <div className="empty-cart">
                    <h3>Your cart is empty!</h3>
                    <p>Looks like you haven't added anything yet.</p>

                    <Link to="/" className="continue-shopping">
                        Continue Shopping
                    </Link>
                </div>
            ) : (
                <div className="cart-content">

                    <div className="cart-items">

                        {cart.map((product) => (
                            <div className="cart-item" key={product._id}>

                                <div className="cart-item-image">
                                    <img
                                        src={product.image}
                                        alt={product.name}
                                    />
                                </div>

                                <div className="cart-item-info">
                                    <h3>{product.name}</h3>
                                    <p>₹{product.price}</p>
                                    <p>Subtotal: ₹{(product.price * product.quantity).toFixed(2)}</p>
                                </div>

                                <div className="cart-item-actions">

                                    <div className="quantity-controls">
                                        <button
                                            onClick={() => decreaseQuantity(product._id)}
                                            disabled={product.quantity === 1}
                                        >
                                            -
                                        </button>

                                        <span>{product.quantity}</span>

                                        <button
                                            onClick={() => increaseQuantity(product._id)}
                                        >
                                            +
                                        </button>
                                    </div>

                                    <button
                                        className="remove-button"
                                        onClick={() => removeFromCart(product._id)}
                                    >
                                        Remove
                                    </button>

                                </div>

                            </div>
                        ))}

                    </div>

                    <div className="cart-summary">
                        <h3>Order Summary</h3>

                        <div className="summary-row">
                            <span>Total Items</span>
                            <span>
                                {cart.reduce((total, item) => total + item.quantity, 0)}
                            </span>
                        </div>

                        <div className="summary-row total-row">
                            <span>Total Amount</span>
                            <span>₹{totalPrice.toFixed(2)}</span>
                        </div>

                        <button
                            className="checkout-button"
                            onClick={() => alert("Thank you for shopping with ShopSphere!")}
                        >
                            Proceed to Checkout
                        </button>

                        <Link to="/" className="continue-link">
                            Continue Shopping
                        </Link>
                    </div>

                </div>
            )}

        </div>
    );
}

export default Cart;
