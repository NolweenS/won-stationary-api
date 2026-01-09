const express = require('express');
const router = express.Router();
const { 
    addOrderItems, 
    getOrders, 
    deleteOrder 
} = require('../controllers/orderController');

// Route voor het aanmaken van een order en het ophalen van alle orders
router.route('/')
    .post(addOrderItems)
    .get(getOrders);

// Route voor het verwijderen van een specifieke order op basis van ID
router.route('/:id')
    .delete(deleteOrder);

module.exports = router;