const mongoose = require('mongoose');
const db = require('../config/db');
const userModel = require('./user.model');

const { Schema } = mongoose;

const urlschema = new Schema({
    userId: {
        type: Schema.Types.ObjectId,
        ref: userModel.modelName
    },
    longUrl: {
        type: String
    },
    shortUrl: {
        type: String
    }
});
const urlmodel = db.model('urlsubmit', urlschema);
module.exports = urlmodel;