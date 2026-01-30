import express from 'express';

import User from '../models/models.register.js';

const router = express.Router();

//  adding a new product in products
router.post('/register', async (req, res) => {              // error in going data from frontend to backend
    try {
        const newUser = new User({
            userName: req.body.userName,
            email: req.body.email,
            contact_number: req.body.contact_number,
            city: req.body.city,
            Password: req.body.Password,
            ConfirmPassword: req.body.ConfirmPassword,
        });
        const savedUser = await newUser.save();
        res.status(201).json(savedUser);
        console.log(savedUser)
    } catch (error) {
        res.status(500).json({ message: 'Error saving user', error });
    }
});

export default router;
