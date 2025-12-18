const postModel = require("../models/post");
const useModel = require("../models/user");

exports.createPost = async (req, res) => {
    const user = await useModel.findOne({ email: req.user.email });
    const post = await postModel.create({ user: user._id, title: req.body.title, content: req.body.content});

    user.posts.push(post._id);
    await user.save();

    res.redirect("/profile");
};


exports.deletePost = async (req, res) => {
  await postModel.findByIdAndDelete(req.params.id);
  res.redirect("/profile");
};


exports.viewPost = async (req, res) => {
    const post = await postModel.findById(req.params.id);
    res.render("post", {post});
}

