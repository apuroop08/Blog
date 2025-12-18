require("dotenv").config();
const express = require("express");
const path = require("path");
const expressLayout = require("express-ejs-layouts");
const cookieParser = require("cookie-parser");
const errorHandler = require("./middlewares/errorHandler");


const authRoutes = require("./routes/authRoutes");
const postRoutes = require("./routes/PostRoutes");

const app = express();

//  Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true}));

// Static files
app.use(express.static(path.join(__dirname, "../public")));

// View Engine 
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "../views"));

app.use(expressLayout);
app.set("layout", "layouts/main");

app.use(cookieParser());


// Routes
app.use("/", authRoutes);
app.use("/", postRoutes);


// Errorhandler
app.use(errorHandler);


module.exports = app;
