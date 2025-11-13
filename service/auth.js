const jwt = require("jsonwebtoken");
const SECRET_KEY = "Rohit@kdm666";

function setUser(user){
    return jwt.sign({
        _id: user._id,
        email: user.email,
    } , SECRET_KEY);
}

function getUser(token){
    return jwt.verify(token ,SECRET_KEY)
}

module.exports = {
    setUser, getUser,
}
