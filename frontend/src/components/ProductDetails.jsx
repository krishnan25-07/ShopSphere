
import { useParams } from 'react-router-dom';
import { useState, useEffect, useContext } from 'react';
import API from '../services/api';
import { CartContext } from '../context/CartContext';

function ProductDetails() {
    const { id } = useParams();
    const [product, setProduct] = useState(null);
    const { addToCart } = useContext(CartContext);

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const response = await API.get(`/products/${id}`);
                setProduct(response.data);
            } catch (error) {
                console.log('Error fetching product:', error);
            }
        };

        fetchProduct();
    }, [id]);

    if (!product) {
        return <h2>Loading product details...</h2>;
    }

    return (
        <div className="product-details">

            <div className="product-details-image">
                <img src={product.image} alt={product.name} />
            </div>

            <div className="product-info-details">

                <p className="details-category">
                    {product.category}
                </p>

                <h2>{product.name}</h2>

                <p className="details-description">
                    {product.description}
                </p>

                <h3>₹{product.price}</h3>

                <p className="details-stock">
                    Available Stock: {product.stock}
                </p>

                <button
                    onClick={() => addToCart(product)}
                    disabled={product.stock === 0}
                >
                    {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
                </button>

            </div>

        </div>
    );
}

export default ProductDetails;
