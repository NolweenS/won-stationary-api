const Category = require('../models/Category');

//GET /categories (Lijst + Search + Limit/Offset)
exports.getAllCategories = async (req, res) => {
    const { name, limit, skip } = req.query;

    let query = {};
    if (name) {
        query.name = { $regex: name, $options: 'i' };
    }

    const categories = await Category.find(query)
        .limit(Number(limit) || 10)
        .skip(Number(skip) || 0);

    const total = await Category.countDocuments(query);

    res.json({
        success: true,
        count: categories.length,
        total: total,
        data: categories
    });
};

// GET /categories/:id (Detail)
exports.getCategoryById = async (req, res) => {
    const category = await Category.findById(req.params.id);

    if (!category) {
        return res.status(404).json({ success: false, message: 'Categorie niet gevonden' });
    }

    res.json({ success: true, data: category });
};

// POST /categories (Create)
exports.createCategory = async (req, res) => {
    try {
        const category = await Category.create(req.body);
        res.status(201).json({ success: true, data: category });
    } catch (error) {
        // Vang duplicate key error af (als naam al bestaat)
        if (error.code === 11000) {
            return res.status(400).json({ success: false, message: 'Deze categorie bestaat al' });
        }
        throw error;
    }
};

// 4. PUT /categories/:id (Update)
exports.updateCategory = async (req, res) => {
    const category = await Category.findByIdAndUpdate(req.params.id, req.body, {
        new: true,
        runValidators: true
    });

    if (!category) {
        return res.status(404).json({ success: false, message: 'Categorie niet gevonden' });
    }

    res.json({ success: true, data: category });
};

//DELETE /categories/:id (Delete)
exports.deleteCategory = async (req, res) => {
    const category = await Category.findByIdAndDelete(req.params.id);

    if (!category) {
        return res.status(404).json({ success: false, message: 'Categorie niet gevonden' });
    }

    res.json({ success: true, message: 'Categorie verwijderd' });
};