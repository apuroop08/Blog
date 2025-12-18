const express = require("express");
const router = express.Router();
const {home, registerPage,loginPage, logoutPage,register, login, logout, profile, search} = require("../controllers/authController");
const isLoggedIn = require("../middlewares/isLoggedIn");

router.get("/", home);
router.get("/register", registerPage);
router.get("/login", loginPage);
router.get("/logout", logoutPage);
router.post("/create", register);
router.post("/login", login);
router.post("/logout", logout);
router.get("/profile", isLoggedIn, profile);
router.get("/search", search);

module.exports = router;
