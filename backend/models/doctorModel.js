// const mongoose = require("mongoose");

// const doctorSchema = new mongoose.Schema({
//     name: { type: String, required: true },
//     email: { type: String, required: true, unique: true },
//     phone: {type:String},
//     address: {type:String},
//     gender: {type:String},
//     dob:{type:Date},
//     specialization: { type: String, required: true },
//     password: {type:String, required:true}
// });

// module.exports = mongoose.model("doctors", doctorSchema);

const mongoose = require("mongoose");

const doctorSchema = new mongoose.Schema({
  name: { type: String, required: true },
  gender: { type: String, required: true },
  dob: { type: Date, required: true },
  specialization: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  phone: { type: String, required: true },
  address: { type: String, required: true },
  password: { type: String, required: true },       // hashed password
  plainPassword: { type: String, required: true },  // actual password for admin view
  date: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Doctor", doctorSchema);
