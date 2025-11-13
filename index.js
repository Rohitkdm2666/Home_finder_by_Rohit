const express = require('express');
const path = require("path");
const cookieParser = require("cookie-parser");
const app = express();
const PORT = 8003;

app.use('/uploads', express.static(path.join(__dirname, 'public/uploads')));

//Importing modules
const {ConnectToMongoDB} = require('./connections');
const Home = require('./models/find');
const Router = require("./routes/find")
const UserRouter = require("./routes/user")
const {restrictToLoginUserOnly} = require("./middlewares/auth");


//Connecting MongoDb
ConnectToMongoDB('mongodb://127.0.0.1:27017/FIND-HOME')
.then(()=> {
    console.log("mongoDb Connected")
})

//middlewares
app.use(express.urlencoded({extended:false}));
app.use(express.json());
app.use(cookieParser());

// Serve uploaded images
app.use("/uploads", express.static("uploads")); // Serve uploaded images

//setting up veiw engine as ejs
app.set("view engine" , "ejs");
app.set("views" , path.resolve("views"));

//Routers
app.use("/home",restrictToLoginUserOnly, Router);
app.use("/" , UserRouter)

//Starting Server
app.listen(PORT , () =>{
    console.log(`Server Started on ${PORT}`)
})