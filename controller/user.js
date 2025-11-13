const { v4: uuidv4 } = require('uuid');
const User = require("../models/user");
const {setUser, getUser} = require("../service/auth")

async function HandleCreateUser(req, res){
    const {username , email , password} = req.body;

    await User.create({
        username,
        email,
        password,
    })
    return res.redirect("/home")
}

async function HandleLoginUser(req, res) {
    const {email , password} = req.body;
    const user = await User.findOne({email , password});

    if(!user) return res.render("login" , {
        error: "Invalid Password or Username"
    })

    const token = setUser(user);
    res.cookie("uid", token);
    return res.redirect("/home");

}


module.exports  = {
    HandleCreateUser,HandleLoginUser,
}