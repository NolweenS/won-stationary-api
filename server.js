const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
require('dotenv').config();
require('express-async-errors');
const connectDB = require('./config/database');

//user routes importeren
const userRoutes = require('./routes/userRoutes');
//product routes importeren
const productRoutes = require('./routes/productRoutes');
//categorie routes importeren
const categoryRoutes = require('./routes/categoryRoutes');
//order routes importeren
const orderRoutes = require('./routes/orderRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

//Verbind met database
connectDB();

//Toeveogen van middleware
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

//Eenvoudige route voor testen aanmaken
app.get('/api/health', (req, res) => {
    res.json({ status: 'OK', 
        message: 'API is healthy',
    database: 'MongoDB' });
});

//gebruik user routes
app.use('/api/users', userRoutes);
//gebruik product routes
app.use('/api/products', productRoutes);
//gebruik categorie routes
app.use('/api/categories', categoryRoutes);
//gebruik order routes
app.use('/api/orders', orderRoutes);

// index.html starten in public map
app.use(express.static('public'));

//Start de server
app.listen(PORT, () => {
    console.log(`Server running in ${process.env.NODE_ENV} mode on port ${PORT}`);
});