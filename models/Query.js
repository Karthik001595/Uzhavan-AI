const mongoose = require('mongoose');

const querySchema = new mongoose.Schema({
    farmerId: String,
    message: String,
    location: String,
    hasImage: Boolean,
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Query", querySchema);