const Order = require('../models/orderModel');
const asyncHandler = require('express-async-handler');

// @desc    Nieuwe order aanmaken
// @route   POST /api/orders
// @access  Public (tijdelijk)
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
            user: user,
            shippingAddress,
            paymentMethod,
            totalPrice
        });

        const createdOrder = await order.save();
        res.status(201).json(createdOrder);
    }
});

module.exports = { addOrderItems };