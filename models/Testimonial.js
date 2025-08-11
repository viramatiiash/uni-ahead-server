const mongoose = require("mongoose");

const TestimonialSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
    maxlength: 100,
  },
  text: {
    type: String,
    required: true,
    trim: true,
    maxlength: 500, 
  },
  stars: {
    type: Number,
    required: true,
    min: 1,
    max: 5,
  },
  order: {
    type: Number,
    required: true,
    default: 1,
  },
});

module.exports = mongoose.model(
  "Testimonial",
  TestimonialSchema,
  "testimonial"
);
