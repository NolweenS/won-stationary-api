const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');

// Gebruiker laten inloggen
router.post('/login', userController.login);

// Alle gebruikers ophalen
router.get('/', userController.getAllUsers);

// Nieuwe gebruiker aanmaken
router.post('/', userController.createUser);

// Gebruiker gegevens aanpassen
router.put('/:id', userController.updateUser);

// Gebruiker verwijderen uit de database
router.delete('/:id', userController.deleteUser);

module.exports = router;