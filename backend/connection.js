const mongoose = require('mongoose');
require('dotenv').config();

const connectDB = async () => {
    try {
        await mongoose.connect('mongodb+srv://vvarshavr:DNFmF7aTidVqcOQ8@cluster0.h6ifwc7.mongodb.net/clinicDB?retryWrites=true&w=majority&appName=Cluster0')
        console.log('mongoDB connected')
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
};

module.exports = connectDB;