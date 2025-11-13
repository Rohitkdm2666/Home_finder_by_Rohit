// const { getUser } = require("../service/auth"); // Import getUser function

// function authMiddleware(req, res, next) {
//     const authHeader = req.header("Authorization");

//     if (!authHeader || !authHeader.startsWith("Bearer ")) {
//         return res.status(401).json({ message: "Unauthorized: No token provided" });
//     }

//     const token = authHeader.replace("Bearer ", "");
//     const decodedUser = getUser(token); // Using getUser to verify and decode the token

//     if (!decodedUser) {
//         return res.status(403).json({ message: "Invalid or expired token" });
//     }

//     req.user = decodedUser; // Attach user info to request
//     next();
// }

// module.exports = { authMiddleware };



const {getUser} = require("../service/auth")

async function restrictToLoginUserOnly(req, res, next){
    const userUid = req.cookies?.uid;
    if(!userUid) return res.redirect("/login");

    const user = getUser(userUid);
    if(!user) return res.redirect("/login");

    req.user = user;
    next();
}

module.exports = {
    restrictToLoginUserOnly,
}