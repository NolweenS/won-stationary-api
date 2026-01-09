const User = require('../models/user');
const jwt = require('jsonwebtoken');

// Alle gebruikers ophalen met zoek, paginatie en sorteren
exports.getAllUsers = async (req, res) => {
    // We kijken of de gebruiker wil zoeken, sorteren of pagineren
    const { name, limit, skip, sort } = req.query;

    //zoekfilter 
    let query = {};
    if (name) {
        query.name = { $regex: name, $options: 'i' }; // case-insensitive zoeken
    }

    // De zoekopdracht voorbereiden
    let result = User.find(query);

    //Sorteren op een veld (zoals naam of aanmaakdatum)
    if (sort) {
        // We sorteren op de waarde die de gebruiker meegeeft
        result = result.sort(sort);
    } else {
        // Standaard tonen we de nieuwste eerst
        result = result.sort('-createdAt');
    }

    //database vragen met limieten
    const users = await result
        .limit(Number(limit) || 10)
        .skip(Number(skip) || 0);

    const total = await User.countDocuments(query);

    res.status(200).json({
        success: true,
        count: users.length,
        total: total, 
        data: users
    });
};

//Gebruiker laten inloggen
exports.login = async (req, res) => {
    const { email, password } = req.body;

    //Controleren of email en wachtwoord zijn ingevuld
    if (!email || !password) {
        return res.status(400).json({ success: false, message: 'Vul alles in' });
    }

    //De gebruiker opzoeken in de database
    const user = await User.findOne({ email });

    //Controleren of de gebruiker bestaat en of het wachtwoord klopt
    if (!user || user.password !== password) {
        return res.status(401).json({ success: false, message: 'Inloggen mislukt' });
    }

    //Een digitaal toegangsbewijs (token) maken
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
        expiresIn: '1d'
    });

    res.status(200).json({
        success: true,
        token: token,
        message: 'Je bent nu ingelogd'
    });
};

//Nieuwe gebruiker aanmaken
exports.createUser = async (req, res) => {
    // Gegevens opslaan in de database
    const newUser = await User.create(req.body);

     res.status(201).json({
        success: true,
        data: newUser
    });
};

//Gebruiker updaten
exports.updateUser = async (req, res) => {
    // Gebruiker opzoeken met id en aanpassen
    const user = await User.findByIdAndUpdate(req.params.id, req.body, {
        new: true,
        runValidators: true
    });
    if (!user) {
        return res.status(404).json({ success: false, message: 'Gebruiker niet gevonden' });
    }
    res.status(200).json({
        success: true,
        data: user
    }); 
};

//Gebruiker verwijderen
exports.deleteUser = async (req, res) => {
    // Zoek de gebruiker en haal hem uit de database
    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) {
        return res.status(404).json({ success: false, message: 'Gebruiker niet gevonden' });
    }

    res.status(200).json({
        success: true,
        message: 'Gebruiker succesvol verwijderd'
    });
};