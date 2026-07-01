const mongoose = require('mongoose');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/urlshortener';

const connection = mongoose.createConnection(MONGO_URI);

connection.on('connected', () => {
    console.log("DB connected");
});

connection.on('error', (err) => {
    console.log("DB connection error:", err);
});

module.exports = connection;
