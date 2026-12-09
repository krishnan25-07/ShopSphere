
import { useState, useEffect } from 'react';
import './App.css';

import { Routes, Route } from 'react-router-dom';
import ProductDetails from './components/ProductDetails';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductList from './components/ProductList';
import API from './services/api';
import SearchBar from './components/SearchBar';
import CategoryFilter from './components/CategoryFilter';
import SortFilter from './components/SortFilter';
import Cart from './components/Cart';
import Footer from './components/Footer';

function App() {
    const [products, setProducts] = useState([]);
    const [searchText, setSearchText] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('');
    const [sortOrder, setSortOrder] = useState('');

    // Search and category filtering
    const filteredProducts = products.filter((product) => {
        const matchesSearch = product.name
            .toLowerCase()
            .includes(searchText.toLowerCase());

        const matchesCategory = selectedCategory === '' ||
            product.category === selectedCategory;

        return matchesSearch && matchesCategory;
    });

    // Sort filtered products by price
    const sortedProducts = [...filteredProducts].sort((a, b) => {
        if (sortOrder === 'asc') {
            return a.price - b.price;
        }

        if (sortOrder === 'desc') {
            return b.price - a.price;
        }

        return 0;
    });

    // Fetch products from backend
    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const response = await API.get('/products');
                setProducts(response.data);
            } catch (error) {
                console.log('Error fetching products:', error);
            }
        };

        fetchProducts();
    }, []);

    return (
        <Routes>
            {/* Homepage */}
            <Route
                path="/"
                element={
                    <div className="app">
                        <Navbar />
                        <Hero />

                        <div className="filter-container">
                              <SearchBar
                                 searchText={searchText}
                                 setSearchText={setSearchText}
                             />

                             <CategoryFilter
                                 selectedCategory={selectedCategory}
                                  setSelectedCategory={setSelectedCategory}
                             />

                             <SortFilter
                                  sortOrder={sortOrder}
                                 setSortOrder={setSortOrder}
                             />
                        </div>

                        <section className="products-section">
                            <h2>Our Products</h2>
                            <ProductList products={sortedProducts} />
                        </section>

                        <Footer />
                    </div>
                }
            />

            {/* Product Details Page */}
            <Route
                path="/products/:id"
                element={<>
                   <ProductDetails />
                   <Footer />
                </>}
            />

            {/* Your Cart Page */}
            <Route 
               path="/cart" 
               element={<>
                 <Cart />
                 <Footer />
                </>} 
            />
        </Routes>
    );
}

export default App;
