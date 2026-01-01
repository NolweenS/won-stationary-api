const User = require('../models/user');

// Alle gebruikers ophalen met zoek en paginatie
exports.getAllUsers = async (req, res) => {
    const{name,limit,skip} = req.query;

    //zoekfilter 
    let query = {};
    if (name) {
        query.name = { $regex: name, $options: 'i' }; // case-insensitive zoeken
    }

    //database vragen 
    const users = await User.find(query)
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

//Nieuwe gebruiker aanmaken
exports.createUser = async (req, res) => {
    const newUser = await User.create(req.body);

     res.status(201).json({
        success: true,
        data: newUser
    });
};

//Gebruiker updaten
exports.updateUser = async (req, res) => {
    // Gebruiker opzoeken met id en updaten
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
}


//Gebruiker verwijderen
exports.deleteUser = async (req, res) => {
    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) {
        return res.status(404).json({ success: false, message: 'Gebruiker niet gevonden' });
    }

    res.status(200).json({
        success: true,
        message: 'Gebruiker succesvol verwijderd'
    });
};