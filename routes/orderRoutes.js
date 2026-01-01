const express = require('express');
const router = express.Router();
const { addOrderItems } = require('../controllers/orderController');

//@desc   Maak een nieuwe bestelling aan
//access  private maar momenteel is het open

router.route('/').post(addOrderItems);
module.exports = router;