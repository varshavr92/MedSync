const mongoose = require("mongoose");

const labTestSchema = new mongoose.Schema({
  testName: { type: String, required: true },
  price: { type: Number, required: true },
  sample: { type: String, required: true }, // e.g., Blood, Urine
  date: { type: Date, default: Date.now },
});

module.exports = mongoose.model("LabTest", labTestSchema);
