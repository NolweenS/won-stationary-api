const Product = require('../models/Product');

//Alle producten ophalen
exports.getAllProducts = async (req, res) => {
    const { name, category, limit, skip } = req.query;
    
    // Filter bouwen
    let query = {};

    //zoeken op naam
    if (name) query.name = { 
        $regex: name, $options: 'i' }; 

    //filteren op categorie
    if (category){
        query.category = category;
    }

    //database vragen
    const products = await Product.find(query)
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
    const product = await Product.create(req.body);
    
    res.status(201).json({
        success: true,
        data: product
    });
};

//Product updaten
exports.updateProduct = async (req, res) => {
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
    const product = await Product.findByIdAndDelete(req.params.id);

    if (!product) {
        return res.status(404).json({ success: false, message: 'Product niet gevonden' });
    }

    res.json({ success: true, message: 'Product verwijderd' });
};