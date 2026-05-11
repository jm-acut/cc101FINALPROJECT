const express = require('express');
const Order = require('../models/Order');
const Cart = require('../models/Cart');
const router = express.Router();

// Create order
router.post('/', async (req, res) => {
    try {
        const { userId, name, email, phone, address, paymentMethod, items, total } = req.body;

        if (!name || !email || !phone || !address || !items || !total) {
            return res.status(400).json({ error: 'Missing required fields' });
        }

        const orderNumber = 'ORD-' + Date.now();
        const estimatedDelivery = new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toLocaleDateString();

        const newOrder = new Order({
            orderNumber,
            userId,
            name,
            email,
            phone,
            address,
            paymentMethod: paymentMethod || 'cod',
            items,
            total,
            estimatedDelivery,
            status: 'pending'
        });

        await newOrder.save();

        // Clear user's cart
        if (userId) {
            await Cart.findOneAndDelete({ userId });
        }

        res.status(201).json({
            message: 'Order created successfully',
            order: newOrder,
            orderNumber: newOrder.orderNumber
        });
    } catch (error) {
        console.error('Error creating order:', error);
        res.status(500).json({ error: 'Failed to create order' });
    }
});

// Get all orders (admin)
router.get('/', async (req, res) => {
    try {
        const orders = await Order.find().sort({ createdAt: -1 });
        res.status(200).json(orders);
    } catch (error) {
        console.error('Error fetching orders:', error);
        res.status(500).json({ error: 'Failed to fetch orders' });
    }
});

// Get order by order number
router.get('/:orderNumber', async (req, res) => {
    try {
        const order = await Order.findOne({ orderNumber: req.params.orderNumber });
        if (!order) {
            return res.status(404).json({ error: 'Order not found' });
        }
        res.status(200).json(order);
    } catch (error) {
        console.error('Error fetching order:', error);
        res.status(500).json({ error: 'Failed to fetch order' });
    }
});

// Get orders by user ID
router.get('/user/:userId', async (req, res) => {
    try {
        const orders = await Order.find({ userId: req.params.userId }).sort({ createdAt: -1 });
        res.status(200).json(orders);
    } catch (error) {
        console.error('Error fetching user orders:', error);
        res.status(500).json({ error: 'Failed to fetch user orders' });
    }
});

// Update order status (admin)
router.patch('/:orderNumber/status', async (req, res) => {
    try {
        const { status } = req.body;

        if (!['pending', 'confirmed', 'shipped', 'delivered', 'cancelled'].includes(status)) {
            return res.status(400).json({ error: 'Invalid status' });
        }

        const order = await Order.findOneAndUpdate(
            { orderNumber: req.params.orderNumber },
            { status, updatedAt: new Date() },
            { new: true }
        );

        if (!order) {
            return res.status(404).json({ error: 'Order not found' });
        }

        res.status(200).json({ message: 'Order status updated', order });
    } catch (error) {
        console.error('Error updating order:', error);
        res.status(500).json({ error: 'Failed to update order' });
    }
});

// Delete order (admin)
router.delete('/:orderNumber', async (req, res) => {
    try {
        const order = await Order.findOneAndDelete({ orderNumber: req.params.orderNumber });

        if (!order) {
            return res.status(404).json({ error: 'Order not found' });
        }

        res.status(200).json({ message: 'Order deleted' });
    } catch (error) {
        console.error('Error deleting order:', error);
        res.status(500).json({ error: 'Failed to delete order' });
    }
});

module.exports = router;
