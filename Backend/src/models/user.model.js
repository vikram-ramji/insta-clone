const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: [true, "Username is required"],
    unique: [true, "Username already exists"],
  },
  email: {
    type: String,
    required: [true, "Email is required"],
    unique: [true, "Email already exists"],
  },
  password: {
    type: String,
    required: [true, "Password is required"],
  },
  isPrivate: {
    type: Boolean,
    default: false,
  },
  bio: String,
  profilePicture: {
    type: String,
    default:
      "https://ik.imagekit.io/vri/default-user.webp?updatedAt=1770817259917",
  },
});

const userModel = mongoose.model("users", userSchema);

module.exports = userModel;
