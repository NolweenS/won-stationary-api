const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Voeg een naam toe'],
        trim: true,
        maxlength: [50, 'Naam mag niet langer zijn dan 50 tekens']
    },
    email: {
        type: String,
        required: [true, 'Voeg een email toe'],
        unique: true,
        match: [
            /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
            'Voeg een geldig emailadres toe'
        ]
    },
    //Wachtwoord toevoegen voor inloggen
    password: {
        type: String,
        required: [true, 'Voeg een wachtwoord toe'],
        minlength: 6
    },
    role: {
        type: String,
        enum: ['user', 'admin'],
        default: 'user'
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('User', UserSchema);