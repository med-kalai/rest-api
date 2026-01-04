// models/User.js
const mongoose = require("mongoose");

// Définition du schéma d'un utilisateur
const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    age: {
        type: Number,
        required: false
    }
}, { timestamps: true });

// Exportation du modèle
module.exports = mongoose.model("User", userSchema);
