const Home = require("../models/find");
const mongoose = require("mongoose");
const multer = require("multer");
const path = require("path");
const Favorite = require("../models/favorite");
const jwt = require("jsonwebtoken");
const SECRET_KEY = "Rohit@kdm666";
const User = require("../models/user")

async function Mainpage(req, res) {
  res.render("main.ejs");
}

async function AddHomePage(req, res) {
  res.render("addhome.ejs");
}

async function AddHome(req, res) {
  const { property_name, price, owner, size, locality } = req.body;

  if (!req.file) {
    return res.status(400).json({ message: "No file uploaded" });
  }
  const token = req.cookies?.uid;
  
  if (!token) return res.redirect("/login");

  // ✅ Decode token to get user ID
  const decoded = jwt.verify(token, SECRET_KEY);
  const user = await User.findById(decoded._id); // This returns a Mongoose doc

  user.profileImage = req.file.path; // Store image path in DB

  const home = new Home({
    property_name: property_name,
    price: price,
    owner: owner,
    size: size,
    locality: locality,
    image: req.file ? req.file.filename : undefined,
  });
  await home.save();
  return res.redirect("/home/showhome")
}

async function ShowHome(req, res) {
  const allHomes = await Home.find({});
  return res.render("showhome.ejs", { allHomes });
}

async function DetailsHome(req, res) {
  const HomeId = req.params.id;
  const home = await Home.findById(HomeId);

  if (!home) {
    return res.status(404).send("Home not found");
  }

  res.render("details.ejs", { home });
}

async function AddToFavorite(req, res) {
  const homeId = req.body.id; // Get home ID from request

  // Find the home
  const home = await Home.findById(homeId);
  if (!home) return res.status(404).send("No home found");

  // Find or create the favorite list
  let favorite = await Favorite.findOne();
  if (!favorite) {
    favorite = new Favorite({ homes: [] });
    await favorite.save();
  }

  // Check if home is already in favorites
  if (!favorite.homes.includes(homeId)) {
    favorite.homes.push(homeId);
    await favorite.save();
    return res.send("added to favorite");
  }
}

async function ShowFavorite(req, res) {
  try {
    let favorite = await Favorite.findOne().populate("homes"); // Populate home details
    if (!favorite || favorite.homes.length === 0)
      return res.send("No favorites yet!");

    res.render("favorites.ejs", { favoriteHomes: favorite.homes });
  } catch (error) {
    console.error("Error fetching favorite homes:", error);
    res.status(500).send("Internal Server Error");
  }
}

module.exports = {
  AddHome,
  ShowHome,
  Mainpage,
  AddHomePage,
  DetailsHome,
  AddToFavorite,
  ShowFavorite,
};
