const express = require('express');
const router = express.Router();

const Product = require('../models/Product');

//SEARCH - find products by name
router.get('/search', async (req, res) => {
    try {
        const keyword = req.query.keyword;

        const products = await Product.find({
            name: {
                $regex: keyword,
                $options: 'i'
            }
        });

        res.status(200).json(products);

    } catch (error) {
        res.status(500).json({
            message: 'Failed to search products',
            error: error.message
        });
    }
});


//GET all products
router.get('/', async (req, res) => {
    try {
        const products = await Product.find();

        res.status(200).json(products);

    } catch (error) {
        res.status(500).json({
            message: 'failed to fetch products',
            error: error.message
        });
    }
});

//FILTER - get products by category
router.get('/category/:category', async (req, res) => {
    try {
        const category = req.params.category;

        const products = await Product.find({
            category: category
        });

        res.status(200).json(products);

    } catch (error) {
        res.status(500).json({
            message: 'Failed to filter products',
            error: error.message
        });
    }
});

//SORT - sort products by price
router.get('/sort/price', async (req, res) => {
    try {
        const order = req.query.order;

        let sortOrder = 1;

        if(order === 'desc') {
            sortOrder = -1;
        }

        const products = await Product.find().sort({
            price: sortOrder
        });

        res.status(200).json(products);

    } catch (error) {
        res.status(500).json({
            message: 'Failed to sort products',
            error: error.message
        });
    }
});

//GET a product by ID
router.get('/:id', async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);

        if(!product) {
            return res.status(404).json({
                message: 'Product not found'
            });
        }

        res.status(200).json(product);

    } catch (error) {
        res.status(500).json({
            message: 'Failed to fetch product',
            error: error.message
        });
    }
});

//POST- add a new product
router.post('/', async (req, res) => {
    try {
        const newProduct = new Product(req.body);

        const savedProduct = await newProduct.save();

        res.status(201).json({
            message: 'Product added successfully!',
            product: savedProduct
        });
    } catch (error) {
        res.status(400).json({
            message: 'Failed to add product',
            error: error.message
        });
    }
});

//PUT - update a product
router.put('/:id', async (req, res) => {
    try {
        const updateProduct = await Product.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );
        if (!updateProduct) {
            return res.status(400).json({
                message: 'Product not found'
            });
        }

        res.status(200).json({
            message: 'Product updated successfully!',
            product: updateProduct
        });

    } catch (error) {
        res.status(400).json({
            message: 'Failed to update product',
            error: error.message
        });
    }
});

//Delete- remove a product
router.delete('/:id', async (req, res) => {
    try {
        const deleteProduct = await Product.findByIdAndDelete(
            req.params.id
        );

        if(!deleteProduct) {
            return res.status(404).json({
                message: 'Product not found'
            });
        }

        res.status(200).json({
            message: 'Product deleted successfully!',
            product: deleteProduct
        });

    } catch (error) {
        res.status(500).json({
            message: 'Failed to delete product',
            error: error.message
        });
    }
});


module.exports = router;