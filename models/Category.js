const mongoose = require('mongoose');

//We bepalen wat een categorie is en wat het bevat
const CategorySchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Voeg een categorienaam toe'],
        trim: true,
        unique: true, 
        maxlength: [50, 'Naam mag niet langer zijn dan 50 tekens']
    },
    description: {
        type: String,
        maxlength: [500, 'Beschrijving mag niet langer zijn dan 500 tekens']
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('Category', CategorySchema);