const mongoose = require('mongoose');
const db = require('../config/db');

const { Schema } = mongoose;
const userschema = new Schema({
    name: {
        type: String
    },
    email: {
        type: String
    },
    password: {
        type: String
    }

})
const userModel = db.model('users', userschema);
module.exports = userModel;