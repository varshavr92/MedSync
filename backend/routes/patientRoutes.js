
// const express = require("express");
// const router = express.Router();
// const Patient = require("../models/patientModel");
// const Counter = require('../models/counterModel')

// // Search patient by regId or phone
// router.get('/search', async (req, res) => {
//   try {
//     const { query } = req.query;
//     if (!query) {
//       return res.status(400).json({ message: "Enter regId or phone" });
//     }
//     const patient = await Patient.findOne({
//       $or: [
//         { regId: Number(query) },
//         { phone: query }
//       ]
//     });
//     if (!patient) {
//       return res.status(400).json({ message: "Patient not found" });
//     }
//     res.json(patient);
//   } catch (err) {
//     res.status(500).json({ message: "Error searching patient", error: err.message });
//   }
// });
// // Add new patient
// router.post("/add", async (req, res) => {
//   try {
//     const { name, dob, email, phone, address, date, bloodgrp } = req.body;

//     if (!name || !dob || !email || !phone || !address || !date || !bloodgrp) {
//       return res.status(400).json({ message: "All fields are required" });
//     }

//     const existingPatient = await Patient.findOne({ email });
//     if (existingPatient) {
//       return res.status(400).json({ message: "Patient already exists" });
//     }

//     //auto increment regId using counter collection
//     let counter = await Counter.findOneAndUpdate(
//       {id:"patient_regId"},
//       {$inc:{seq:1}},
//       { new:true, upsert:true}
//     )

//     const regId = counter.seq;

//     const patient = new Patient({ regId,name, dob, email, phone, address, date, bloodgrp });
//     await patient.save();

//     res.status(201).json({ message: "Patient added successfully", patient });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: "Server error", error: err.message });
//   }
// });

// //Get all patients
// router.get("/all", async (req,res)=>{
//     try{
//         const patients = await Patient.find();
//         res.json(patients)

//     }
//     catch(err){
//     res.status(400).json({message:"server error" ,error:err.message})
//     }
// });

// //  // Search patient by regId or phone
// // router.get('/search', async (req, res) => {
// //   try {
// //     const { query } = req.query;
// //     if (!query) {
// //       return res.status(400).json({ message: "Enter regId or phone" });
// //     }
// //       console.log('Searching for patient with regId:', Number(query), 'or phone:', query);
// //       const allPatients = await Patient.find();
// //       console.log('All patients:', allPatients.map(p => ({ regId: p.regId, phone: p.phone })));
// //       const patient = await Patient.findOne({
// //         $or: [
// //           { regId: Number(query) },
// //           { phone: query }
// //         ]
// //       });
// //     if (!patient) {
// //       return res.status(400).json({ message: "Patient not found" });
// //     }
// //     res.json(patient);
// //   } catch (err) {
// //     res.status(500).json({ message: "Error searching patient", error: err.message });
// //   }
// // });





// //get patient by id 
// router.get("/:id", async (req,res)=>{
//     try{
//         const patient = await Patient.findById(req.params.id);
//         if(!patient){
//             return res.status(404).json({message:"patient not found"})

//         }
//         res.json(patient);
//     }
//     catch(err){
//     res.status(400).json({message:"server error", error:err.message})
//     }
// })


// //update patient

// router.put('/:id' , async(req,res)=>{
//   try{
//     const updatedPatient = await Patient.findByIdAndUpdate(
//       req.params.id,
//       req.body,
//       {new:true}
//     );
//     if(!updatedPatient){
//       return res.status(400).json({message:"patient not found"})
//     }
//     res.json({message:"patient updated Successfully", updatedPatient})
//   }catch(err){
//   res.status(400).json({message:"server error", error:err.message})
//   }
// });


// //delete patient
//  router.delete('/:id' , async (req,res)=>{
//   try{
//     const deletedPatient = await Patient.findByIdAndDelete(req.params.id)
//     if(!deletedPatient){
//       return res.status(400).json({message:"patient not found"})
//     }
//     res.json({message:"patient deleted successfully"})
//   }catch(err){
//     res.status(400).json({message:"server error", error:err.message})
//   }
//  })



// module.exports =router;




const express = require("express");
const router = express.Router();
const Patient = require("../models/patientModel");
const Counter = require("../models/counterModel");

// ------------------- SEARCH -------------------
// Search patient by regId or phone
router.get("/search", async (req, res) => {
  try {
    const { query } = req.query;
    if (!query) {
      return res.status(400).json({ message: "Enter regId or phone" });
    }

    const patient = await Patient.findOne({
  $or: [
    { regId: Number(query) }, // cast to number
    { phone: query }          // phone is string
  ]
});



    if (!patient) {
      return res.status(404).json({ message: "Patient not found" });
    }

    res.json(patient);
  } catch (err) {
    res.status(500).json({ message: "Error searching patient", error: err.message });
  }
});

// ------------------- CREATE -------------------
// Add new patient
router.post("/add", async (req, res) => {
  try {
    const { name, dob, email, phone, address, date, bloodgrp } = req.body;

    if (!name || !dob || !email || !phone || !address || !date || !bloodgrp) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const existingPatient = await Patient.findOne({ email });
    if (existingPatient) {
      return res.status(400).json({ message: "Patient already exists" });
    }

    // auto-increment regId using counter collection
    let counter = await Counter.findOneAndUpdate(
      { id: "patient_regId" },
      { $inc: { seq: 1 } },
      { new: true, upsert: true }
    );

    const regId = counter.seq;

    const patient = new Patient({ regId, name, dob, email, phone, address, date, bloodgrp });
    await patient.save();

    res.status(201).json({ message: "Patient added successfully", patient });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

// ------------------- READ -------------------
// Get all patients
router.get("/all", async (req, res) => {
  try {
    const patients = await Patient.find();
    res.json(patients);
  } catch (err) {
    res.status(400).json({ message: "Server error", error: err.message });
  }
});

// Get patient by id
router.get("/:id", async (req, res) => {
  try {
    const patient = await Patient.findById(req.params.id);
    if (!patient) {
      return res.status(404).json({ message: "Patient not found" });
    }
    res.json(patient);
  } catch (err) {
    res.status(400).json({ message: "Server error", error: err.message });
  }
});

// ------------------- UPDATE -------------------
router.put("/:id", async (req, res) => {
  try {
    const updatedPatient = await Patient.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!updatedPatient) {
      return res.status(404).json({ message: "Patient not found" });
    }
    res.json({ message: "Patient updated successfully", updatedPatient });
  } catch (err) {
    res.status(400).json({ message: "Server error", error: err.message });
  }
});

// ------------------- DELETE -------------------
router.delete("/:id", async (req, res) => {
  try {
    const deletedPatient = await Patient.findByIdAndDelete(req.params.id);
    if (!deletedPatient) {
      return res.status(404).json({ message: "Patient not found" });
    }
    res.json({ message: "Patient deleted successfully" });
  } catch (err) {
    res.status(400).json({ message: "Server error", error: err.message });
  }
});

module.exports = router;
