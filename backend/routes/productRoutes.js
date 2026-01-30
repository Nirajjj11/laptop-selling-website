import express from 'express';
import Product from '../models/models.product.js';

const router = express.Router();

//  adding a new product in products
router.post('/products', async (req, res) => {
    try {
        const newProduct = new Product({
            productName: req.body.productName,
            productDescription: req.body.productDescription,
            productPrice: req.body.productPrice,
            productFeature: req.body.productFeature,
            productCondition: req.body.productCondition,
            productReturnPolicy: req.body.productReturnPolicy,
        });
        const savedProduct = await newProduct.save();
        res.status(201).json(savedProduct);
    } catch (error) {
        res.status(500).json({ message: 'Error saving product', error });
    }
});

export default router;
