const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    username: String,
    email: {
        type: String,
        unique: true
    },
    password: String,

    role:  {
        type: String,
        default: "reader"
    },

    posts: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: "post"
        },
    ],
},
{
    timestamps: true,
},

);

module.exports = mongoose.model("user", userSchema);
