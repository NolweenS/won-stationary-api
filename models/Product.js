const mongoose = require('mongoose');

//We bepalen wat een product is en wat het bevat
const ProductSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Voeg een productnaam toe'],
        trim: true,
        maxlength: [100, 'Naam mag niet langer zijn dan 100 tekens']
    },
    price: {
        type: Number,
        required: [true, 'Voeg een prijs toe']
    },
    description: {
        type: String,
        required: [true, 'Voeg een beschrijving toe']
    },
    category: {
        type: String,
        required: [true, 'Voeg een categorie toe'],
        enum: ['pennen', 'papier', 'mappen', 'accessoires', 'overig'],
        default: 'overig'
    },
    stock: {
        type: Number,
        default: 0
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('Product', ProductSchema);