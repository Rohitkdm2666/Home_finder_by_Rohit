const mongoose = require("mongoose");

const FavoriteSchema = new mongoose.Schema({
    homes: [{ type: mongoose.Schema.Types.ObjectId, ref: "homemodel" }]
});

const Favorite = mongoose.model("Favorite", FavoriteSchema);

module.exports = Favorite;
