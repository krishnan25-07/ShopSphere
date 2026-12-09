require('dotenv').config();

const express = require('express');
const connectDB = require('./config/db');
const productRoutes = require('./routes/productRoutes');

const app = express();
const cors = require('cors');

const PORT = process.env.PORT || 5000;

//Middleware
app.use(express.json())
app.use(express.urlencoded({ extended: true}));
app.use(cors());

//Product routes
app.use('/api/products', productRoutes);

//Test route
app.get('/', (req, res) => {
    res.send('Welcome tp ShopSphere API');
});

//Start server
const startServer = async () => {
    console.log('Starting ShopSphere...');
    
    await connectDB();

    app.listen(PORT, () => {
       console.log(`Server is running on port ${PORT}`);
    });
};

startServer();