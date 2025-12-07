//here will descrbe the shape of data and colletions

const mongoose = require("mongoose");

const bookSchema = new mongoose.Schema({
    title: {type: String, required: true},
    author: {type: String, required: true},
    year: Number,
    genre: String,
},{
    timestamps: true,
    versionKey: false,
});

const bookLib = mongoose.model("bookLib", bookSchema);

module.exports = bookLib;