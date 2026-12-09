import ProductCard from "./ProductCard";

function ProductList({ products }) {
    return (
        <div className="product-grid">
            {products.map((product) => (
                <ProductCard
                  key={product._id}
                  product={product}
                />
            ))}
        </div>
    );
}

export default ProductList;