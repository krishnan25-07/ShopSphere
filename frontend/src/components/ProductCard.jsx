
import { useContext } from 'react';
import { CartContext } from '../context/CartContext';
import { Link } from 'react-router-dom';

function ProductCard({ product }) {
    const { addToCart } = useContext(CartContext);

    return (
        <div className="product-card">

            <Link
                to={`/products/${product._id}`}
                className="product-link"
            >
                <div className="product-image">
                    <img src={product.image} alt={product.name} />
                </div>

                <div className="product-info">
                    <h3>{product.name}</h3>
                    <p className="product-category">{product.category}</p>
                    <h4>₹{product.price}</h4>
                </div>
            </Link>

            <div className="product-actions">
                <button onClick={() => addToCart(product)}>
                    Add to Cart
                </button>
            </div>

        </div>
    );
}

export default ProductCard;
