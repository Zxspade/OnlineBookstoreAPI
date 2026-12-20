
const mongoose = require("mongoose");

const bookSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim: true
    },

    author: {
        type: String,
        required: true,
        trim: true
    },

    genre: {
        type: String
    },

    price: {
        type: Number,
        required: true,
        min: 0
    },

    publishedDate: {
        type: Date
    },

    inStock: {
        type: Boolean,
        default: true
    }
});

module.exports = mongoose.model("Book", bookSchema);
