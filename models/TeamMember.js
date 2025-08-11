const mongoose = require("mongoose");

const TeamMemberSchema = new mongoose.Schema({
  order: Number,
  photo: String,
  name: String,
  position: String,
  description: String,
});

module.exports = mongoose.model("TeamMember", TeamMemberSchema, "team_members");
