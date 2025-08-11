const mongoose = require("mongoose");

const AboutUsSchema = new mongoose.Schema({
  miniTitle: String,
  text: String,
  videoUrl: String,
});

module.exports = mongoose.model("AboutUs", AboutUsSchema, "about_us");
