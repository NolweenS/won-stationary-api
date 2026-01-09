const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');

// Alle producten ophalen (ondersteunt zoeken en sorteren)
router.get('/', productController.getAllProducts);

// Een nieuw product toevoegen aan de database
router.post('/', productController.createProduct);

// De gegevens van een product aanpassen
router.put('/:id', productController.updateProduct);

// Een product verwijderen uit de database
router.delete('/:id', productController.deleteProduct);

module.exports = router;