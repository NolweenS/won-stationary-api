const Order = require('../models/orderModel');
const asyncHandler = require('express-async-handler');

// @desc    Nieuwe order aanmaken
// @route   POST /api/orders
// @access  Public
const addOrderItems = asyncHandler(async (req, res) => {
    const {
        orderItems,
        shippingAddress,
        paymentMethod,
        totalPrice,
        user
    } = req.body;

    if (orderItems && orderItems.length === 0) {
        res.status(400);
        throw new Error('Geen items in bestelling');
    } else {
        const order = new Order({
            orderItems,
            user,
            shippingAddress,
            paymentMethod,
            totalPrice
        });

        const createdOrder = await order.save();
        res.status(201).json(createdOrder);
    }
});

// @desc    Alle orders ophalen
// @route   GET /api/orders
// @access  Public
const getOrders = asyncHandler(async (req, res) => {
    const orders = await Order.find({});
    res.json(orders);
});

// @desc    Order verwijderen
// @route   DELETE /api/orders/:id
// @access  Public
const deleteOrder = asyncHandler(async (req, res) => {
    const order = await Order.findById(req.params.id);

    if (order) {
        await order.deleteOne();
        res.json({ message: 'Order verwijderd' });
    } else {
        res.status(404);
        throw new Error('Order niet gevonden');
    }
});

module.exports = { 
    addOrderItems, 
    getOrders, 
    deleteOrder 
};