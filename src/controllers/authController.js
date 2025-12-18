const userModel = require("../models/user");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

exports.home = (req, res) => {
    res.render("index");
};

exports.registerPage = (req, res) => {
    res.render("register");
};

exports.loginPage = (req, res) => {
    res.render("login");
};

exports.logoutPage = (req, res) => {
    res.render("logout");
};

exports.register = async (req, res) => {
    const { username, email, password, role} = req.body;
    let user = await userModel.findOne({ email });
    if (user) return res.status(500).send("User Already Exists");

    const hash = await bcrypt.hash(password, 10);
    user = await userModel.create({ username, email, password: hash, role});

    const token = jwt.sign({ email, userid: user._id }, "shhhhh");
    res.cookie("token", token);
    res.send("registered");
};

exports.login = async (req, res) => {
    const { email, password } = req.body;
    const user = await userModel.findOne({ email });
    if (!user) return res.redirect("/login");

    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.redirect("/login");
    
    const token = jwt.sign({ email, userid: user._id }, "shhhhh");
    res.cookie("token", token);
    res.redirect("/profile");
};

exports.logout = async (req, res) => {
    const {email, password} = req.body;
    const user = await userModel.findOne({email});
    
    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.redirect("/logout");

    res.cookie("token", "");
    res.redirect("/login");
};

exports.profile = async (req, res) => {
    const user = await userModel.findOne({ email: req.user.email }).populate("posts");
    
    res.render("profile", { user });
};


exports.search = async (req, res) => {
    try {
        const { username } = req.query; 

        if (!username) {
            return res.redirect("profile");
        }

        const user = await userModel
            .findOne({ username })
            .populate("posts");

        if (!user) {
            return res.status(404).send("User not found");
        }

        res.render("profile", { user });
    } catch (err) {
        console.error(err);
        res.status(500).send("Server error");
    }
};
