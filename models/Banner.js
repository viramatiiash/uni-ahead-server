const mongoose = require("mongoose");

const BannerSchema = new mongoose.Schema({
  title: String,
  text: String,
  photos: [
    {
      url: String,
      publicId: String,
      order: Number,
    },
  ],
});

module.exports = mongoose.model("Banner", BannerSchema, "banner");
