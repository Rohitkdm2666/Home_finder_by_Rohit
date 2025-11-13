// const User = require("../models/user");
// const jwt = require("jsonwebtoken");

// const SECRET_KEY = "Rohit@kdm666";

// async function registerUser(req, res){
//     const {username , email, password} = req.body; 

//     //check if user already exists
//     const existsUser = await User.findOne({email})
//     if(existsUser) return res.status(400).json({ message: "User already exists" });

//     const newUser  = await User.create({
//         username,
//         email,
//         password:password,
//     });

//     res.status(201).redirect("/home");
// }

// async function loginUser(req, res){
//     const {email, password} = req.body;
//     const user = await User.findOne({email});

//     //checking if email and password is correct or not
//     if(!user || user.password !== password) return res.status(400).redirect("/login");

//     //generating Token
    
//     return res.status(200).redirect("/home");
// }

// module.exports  = {
//     registerUser, loginUser
// }
