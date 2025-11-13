const express = require("express");
const {Mainpage,AddHome,ShowHome,AddHomePage,DetailsHome,AddToFavorite,ShowFavorite,} = require("../controller/find");
const router = express.Router();
const upload = require("../multerconfig"); // Import multer config
const User = require("../models/user"); // Import User model
const {getUser} = require("../service/auth")
const mongoose = require("mongoose");


router.get("/", Mainpage);
router.get("/addhome", AddHomePage);
router.post("/addhome", upload.single("images"), AddHome);
router.get("/showhome", ShowHome);
router.get("/showhome/details/:id", DetailsHome);

// Route to add a home to favorites
router.post("/favorites", AddToFavorite);
// Route to show all favorite homes
router.get("/show", ShowFavorite);

module.exports = router;
