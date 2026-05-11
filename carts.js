const express = require('express');
const Cart = require('../models/Cart');
const router = express.Router();

// Get cart for user (using sessionId or userId)
router.get('/:userId', async (req, res) => {
    try {
        let cart = await Cart.findOne({ userId: req.params.userId });
        if (!cart) {
            cart = { userId: req.params.userId, items: [] };
        }
        res.status(200).json(cart);
    } catch (error) {
        console.error('Error fetching cart:', error);
        res.status(500).json({ error: 'Failed to fetch cart' });
    }
});

// Add item to cart
router.post('/:userId/items', async (req, res) => {
    try {
        const { productId, name, price, quantity, image } = req.body;
        const userId = req.params.userId;

        if (!productId || !quantity) {
            return res.status(400).json({ error: 'productId and quantity are required' });
        }

        let cart = await Cart.findOne({ userId });
        if (!cart) {
            cart = new Cart({ userId, items: [] });
        }

        const existingItem = cart.items.find(item => item.productId === productId);
        if (existingItem) {
            existingItem.quantity += quantity;
        } else {
            cart.items.push({ productId, name, price, quantity, image });
        }

        cart.updatedAt = new Date();
        await cart.save();

        res.status(200).json({ message: 'Item added to cart', cart });
    } catch (error) {
        console.error('Error adding to cart:', error);
        res.status(500).json({ error: 'Failed to add item to cart' });
    }
});

// Remove item from cart
router.delete('/:userId/items/:productId', async (req, res) => {
    try {
        const cart = await Cart.findOne({ userId: req.params.userId });
        if (!cart) {
            return res.status(404).json({ error: 'Cart not found' });
        }

        cart.items = cart.items.filter(item => item.productId !== req.params.productId);
        cart.updatedAt = new Date();
        await cart.save();

        res.status(200).json({ message: 'Item removed from cart', cart });
    } catch (error) {
        console.error('Error removing from cart:', error);
        res.status(500).json({ error: 'Failed to remove item from cart' });
    }
});

// Clear cart
router.delete('/:userId', async (req, res) => {
    try {
        await Cart.findOneAndDelete({ userId: req.params.userId });
        res.status(200).json({ message: 'Cart cleared' });
    } catch (error) {
        console.error('Error clearing cart:', error);
        res.status(500).json({ error: 'Failed to clear cart' });
    }
});

// Update cart item quantity
router.patch('/:userId/items/:productId', async (req, res) => {
    try {
        const { quantity } = req.body;
        const cart = await Cart.findOne({ userId: req.params.userId });

        if (!cart) {
            return res.status(404).json({ error: 'Cart not found' });
        }

        const item = cart.items.find(item => item.productId === req.params.productId);
        if (!item) {
            return res.status(404).json({ error: 'Item not found in cart' });
        }

        if (quantity > 0) {
            item.quantity = quantity;
        } else {
            cart.items = cart.items.filter(item => item.productId !== req.params.productId);
        }

        cart.updatedAt = new Date();
        await cart.save();

        res.status(200).json({ message: 'Cart updated', cart });
    } catch (error) {
        console.error('Error updating cart:', error);
        res.status(500).json({ error: 'Failed to update cart' });
    }
});

module.exports = router;
