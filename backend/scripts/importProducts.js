
require('dotenv').config();
const connectDB = require('../config/db');
const Product = require('../models/Product');

const fetchProducts = async () => {
    try {
        // Connect to MongoDB
        await connectDB();

        // Fetch 50 different products, skipping the first 30
        const response = await fetch(
            'https://dummyjson.com/products?limit=50&skip=30'
        );

        if (!response.ok) {
            throw new Error('Failed to fetch products');
        }

        const data = await response.json();

        // Convert products into our MongoDB format
        const products = data.products.map((item) => ({
            name: item.title,
            description: item.description,
            price: item.price,
            category: item.category,
            image: item.thumbnail,
            stock: item.stock
        }));

        // Remove old products
        await Product.deleteMany({});

        // Insert the new products
        await Product.insertMany(products);

        console.log('Products replaced successfully!');
        console.log('Total products:', products.length);

        process.exit(0);

    } catch (error) {
        console.log('Error fetching products:', error.message);
        process.exit(1);
    }
};

fetchProducts();
