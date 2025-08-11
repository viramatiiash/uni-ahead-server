const mongoose = require("mongoose");

const FaqItemSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  order: {
    type: Number,
    required: true,
    default: 1,
  },
});

module.exports = mongoose.model("FaqItem", FaqItemSchema, "faq_items");
