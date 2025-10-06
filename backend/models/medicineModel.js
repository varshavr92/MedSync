// const mongoose = require("mongoose");

// const medicineSchema = new mongoose.Schema({
//   name: { type: String, required: true },
//   category: { type: String }, // Tablet, Syrup, Injection etc.
//   dosage: { type: String },   // e.g. 500mg, 10ml
//   quantity: { type: Number, required: true },
//   price: { type: Number, required: true },
//   expiryDate: { type: Date, required: true },
//   status: { type: String, enum: ["Available", "Out of Stock"], default: "Available" },
//   addedBy: { type: mongoose.Schema.Types.ObjectId, ref: "pharmacists" }, // pharmacist who added
//   date: { type: Date, default: Date.now }
// });

// module.exports = mongoose.model("Medicine", medicineSchema);


// models/medicineModel.js
const mongoose = require("mongoose");

const medicineSchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true },
  brand: { type: String },
  category: { type: String },
  dosage: { type: String },
  quantity: { type: Number, default: 0 }, // current stock
  price: { type: Number, default: 0 },
  expiryDate: { type: Date },
  status: { type: String, enum: ["available", "out-of-stock", "unavailable"], default: "available" },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
});

medicineSchema.pre("save", function (next) {
  this.updatedAt = Date.now();
  if (this.quantity <= 0) this.status = "out-of-stock";
  else this.status = "available";
  next();
});

module.exports = mongoose.model("Medicine", medicineSchema);
