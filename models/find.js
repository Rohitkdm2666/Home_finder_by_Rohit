const mongoose = require("mongoose");

const HomeSchema = new mongoose.Schema({
    property_name:{
        type:String,
        required: true,
    },
    price:{
        type:Number,
        required: true,
    },
    owner:{
        type:String,
        required: true,
    },
    size:{
        type:String,
        required: true,
    },
    locality:{
        type:String,
        required: true,
    },
    image:{
        type:String,
    },
    createdAt: { type: Date, default: Date.now }
})

const Home = mongoose.model("homemodel" , HomeSchema);
module.exports = Home;