// const mongoose = require('mongoose')

// const prescriptionSchema = new mongoose.Schema({
//     appointmentId:{type :mongoose.Schema.Types.ObjectId, ref:"Appointment", required:true},
//     patientId :{type :mongoose.Schema.Types.ObjectId, ref:"patients", required:true},
//     doctorId:{type :mongoose.Schema.Types.ObjectId, ref:"Doctor", required:true},
//     symptoms:{type:String, required:true},
//     diagnosis:{type:String, required:true},
//     medicines :{type:String, required:true},
//     date: { type: Date, default: Date.now }
// }, { timestamps: true });

// module.exports =mongoose.model ("Prescription", prescriptionSchema)


// models/prescriptionModel.js
// const mongoose = require("mongoose");

// const prescribedMedicineSchema = new mongoose.Schema({
//   medicineId: { type: mongoose.Schema.Types.ObjectId, ref: "Medicine" },
//   name: { type: String, required: true },
//   quantity: { type: Number, required: true, default: 1 },
//   price: { type: Number, required: true,  } ,
//    amount: { type: Number, default: 0 }
// }, { _id: false });

// const prescriptionSchema = new mongoose.Schema({
//   appointmentId: { type: mongoose.Schema.Types.ObjectId, ref: "Appointment", required: true },
//   patientId: { type: mongoose.Schema.Types.ObjectId, ref: "patients", required: true },
//   doctorId: { type: mongoose.Schema.Types.ObjectId, ref: "Doctor", required: true },
//   symptoms: { type: String, required: true },
//   diagnosis: { type: String, required: true },
//   medicines: { type: [prescribedMedicineSchema], default: [] }, // selected pharmacy medicines
//   otherMedicines: { type: String }, 
//    totalAmount: { type: Number, default: 0 },// not-available meds written by doctor
//   date: { type: Date, default: Date.now }
// }, { timestamps: true });

// module.exports = mongoose.model("Prescription", prescriptionSchema);

// const mongoose = require("mongoose");

// Sub-schema for medicines prescribed from pharmacy
// const prescribedMedicineSchema = new mongoose.Schema(
//   {
//     medicineId: { type: mongoose.Schema.Types.ObjectId, ref: "Medicine" },
//     name: { type: String, required: true },
//     quantity: { type: Number, required: true, default: 1 },
//     price: { type: Number, required: true },
//     amount: { type: Number, default: 0 }, // price * quantity
//   },
//   { _id: false } // don't create separate _id for each medicine
// );

// // Sub-schema for lab tests
// const prescribedLabTestSchema = new mongoose.Schema(
//   {
//     labTestId: { type: mongoose.Schema.Types.ObjectId, ref: "LabTest" },
//     testName: { type: String, required: true },
//     price: { type: Number, required: true },
//   },
//   { _id: false }
// );

// // Main prescription schema
// const prescriptionSchema = new mongoose.Schema(
//   {
//     appointmentId: {
//       type: mongoose.Schema.Types.ObjectId,
//       ref: "Appointment",
//       required: true,
//     },
//     patientId: {
//       type: mongoose.Schema.Types.ObjectId,
//       ref: "patients",
//       required: true,
//     },
//     doctorId: {
//       type: mongoose.Schema.Types.ObjectId,
//       ref: "Doctor",
//       required: true,
//     },
//     symptoms: { type: String, required: true },
//     diagnosis: { type: String, required: true },
//     medicines: { type: [prescribedMedicineSchema], default: [] }, // pharmacy medicines
//     otherMedicines: { type: String, default: "" }, // manually written meds
//     labTests: { type: [prescribedLabTestSchema], default: [] }, // selected lab tests
//     otherLabtests:{type:String,default:""},
//     totalAmount: { type: Number, default: 0 }, // pharmacist calculates
//     date: { type: Date, default: Date.now },
//   },
//   { timestamps: true }
// );

// module.exports = mongoose.model("Prescription", prescriptionSchema);




const mongoose = require("mongoose");

// Sub-schema for medicines prescribed from pharmacy
const prescribedMedicineSchema = new mongoose.Schema(
  {
    medicineId: { type: mongoose.Schema.Types.ObjectId, ref: "Medicine" },
    name: { type: String, required: true },
    quantity: { type: Number, required: true, default: 1 },
    price: { type: Number, required: true },
    amount: { type: Number, default: 0 }, // price * quantity
  },
  { _id: false }
);

// Sub-schema for lab tests
const prescribedLabTestSchema = new mongoose.Schema(
  {
    labTestId: { type: mongoose.Schema.Types.ObjectId, ref: "LabTest" },
    testName: { type: String, required: true },
    price: { type: Number, required: true },
  },
  { _id: false }
);

// Main prescription schema
const prescriptionSchema = new mongoose.Schema(
  {
    appointmentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Appointment",
      required: true,
    },
    patientId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "patients",
      required: true,
    },
    doctorId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Doctor",
      required: true,
    },
    symptoms: { type: String, required: true },
    diagnosis: { type: String, required: true },
    medicines: { type: [prescribedMedicineSchema], default: [] },
    otherMedicines: { type: String, default: "" },
    labTests: { type: [prescribedLabTestSchema], default: [] },
    otherLabtests: { type: String, default: "" },
    totalAmount: { type: Number, default: 0 },
    date: { type: Date, default: Date.now },

    // ✅ NEW paymentStatus field
    paymentStatus: {
      type: String,
      enum: ["pending", "completed", "cash"],
      default: "pending",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Prescription", prescriptionSchema);
