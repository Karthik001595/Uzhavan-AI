const mongoose = require("mongoose");

const messageSchema = new mongoose.Schema({
  role: String,
  content: String,
  district: String,
  diseaseRegions: Array,
  source: String
}, { timestamps: true });

module.exports = mongoose.model("Message", messageSchema);