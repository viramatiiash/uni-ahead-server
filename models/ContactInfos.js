const mongoose = require("mongoose");

const ContactInfosSchema = new mongoose.Schema({
  telegram: String,
  whatsapp: String,
  instagram: String,
  emailLink: String,
  phoneLink: String,
  emailText: String,
  phoneText: String,
});

module.exports = mongoose.model(
  "ContactInfos",
  ContactInfosSchema,
  "contact_infos"
);
