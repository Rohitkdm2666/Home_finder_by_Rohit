const express = require("express");
const {HandleCreateUser, HandleLoginUser} = require("../controller/user")

// const {registerUser, loginUser} = require("../controller/auth");
const {authMiddleware} = require("../middlewares/auth") 
const router = express.Router();

router.post("/signup" ,HandleCreateUser);
router.post("/login" , HandleLoginUser);

// // Protected route
// router.get("/profile", authMiddleware, (req, res) => {
//     res.json({ message: "This is a protected profile page", user: req.user });
// });

router.get("/signup", (req, res) =>{
    return res.render("signup")
})

router.get("/login", (req, res) =>{
    return res.render("login")
})

module.exports = router;