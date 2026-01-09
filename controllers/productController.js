const Product = require('../models/Product');

//Alle producten ophalen
exports.getAllProducts = async (req, res) => {
    // We kijken of de gebruiker wil zoeken, filteren, sorteren of pagineren
    const { name, category, limit, skip, sort } = req.query;
    
    // Filter bouwen
    let query = {};

    //zoeken op naam
    if (name) query.name = { 
        $regex: name, $options: 'i' }; 

    //filteren op categorie
    if (category){
        query.category = category;
    }

    // De zoekopdracht voorbereiden
    let result = Product.find(query);

    //Sorteren op een veld (zoals prijs of naam)
    if (sort) {
        // We sorteren op de waarde die de gebruiker meegeeft
        result = result.sort(sort);
    } else {
        // Als er geen sortering is gekozen, tonen we de nieuwste eerst
        result = result.sort('-createdAt');
    }

    //database vragen met limieten
    const products = await result
        .limit(Number(limit) || 10)
        .skip(Number(skip) || 0);

    const total = await Product.countDocuments(query);

    res.json({
        success: true,
        count: products.length,
        total: total,
        data: products
    });
};

//Product aanmaken
exports.createProduct = async (req, res) => {
    // Nieuwe gegevens opslaan in de database
    const product = await Product.create(req.body);
    
    res.status(201).json({
        success: true,
        data: product
    });
};

//Product updaten
exports.updateProduct = async (req, res) => {
    // Zoek het juiste product met het ID en pas het aan
    const product = await Product.findByIdAndUpdate(req.params.id, req.body, {
        new: true,
        runValidators: true
    });

    if (!product) {
        return res.status(404).json({ success: false, message: 'Product niet gevonden' });
    }

    res.json({ success: true, data: product });
};

//Product verwijderen
exports.deleteProduct = async (req, res) => {
    // Zoek het product met het ID en haal het uit de database
    const product = await Product.findByIdAndDelete(req.params.id);

    if (!product) {
        return res.status(404).json({ success: false, message: 'Product niet gevonden' });
    }

    res.json({ success: true, message: 'Product verwijderd' });
};