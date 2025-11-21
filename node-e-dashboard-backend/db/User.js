const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  password: String,
  mobile: Number,
  location: String,
});

module.exports = mongoose.model("users", userSchema);
