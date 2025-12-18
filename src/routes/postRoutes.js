const express = require("express");
const router = express.Router();
const {createPost, deletePost, viewPost} = require("../controllers/postController");
const isLoggedIn = require("../middlewares/isLoggedIn");

router.post("/post", isLoggedIn, createPost);
router.get("/post/:id", isLoggedIn, viewPost);

router.get("/delete/:id", isLoggedIn, deletePost);

module.exports = router;
