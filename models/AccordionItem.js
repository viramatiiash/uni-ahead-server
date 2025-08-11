const mongoose = require("mongoose");

const AccordionItemSchema = new mongoose.Schema({

  title: { type: String, required: true },
  description: { type: String, required: true },
  accordionIcon: { type: String, default: null },
});

module.exports = AccordionItemSchema;
