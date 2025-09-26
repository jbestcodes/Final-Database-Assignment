const mongoose = require('mongoose');

const courseSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String },
  credits: { type: Number, required: true }
});

module.exports = mongoose.model('Course', courseSchema);
