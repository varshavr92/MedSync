// const express = require('express')
// const router = express.Router()
// const Medicine = require('../models/medicineModel')


// //add medicine
// router.post ('/add', async(req,res)=>{
//     try{
//         const medicine = new Medicine(req.body);
//         await medicine.save();
//         res.status(201).json({message:"Medicine added successfully", medicine})
//     }
//     catch(err){
//         res.status(400).json({message:err.message})
//     }
// });

// //get all medicine
// router.get('/all', async(req,res)=>{
//     try{
//         const medicines = await Medicine.find()
//         res.json(medicines)
//     }catch(err){
//         res.status(500).json({ message: "Server error", error: err.message})
//     }
// });

// //update medicine
// router.put('/:id', async(req,res)=>{
//     try{
//         const updated = await Medicine.findByIdAndUpdate(req.params.id,
//             req.body ,
//             {new:true})
//     if (!updated) return res.status(404).json({ message: "Medicine not found" });
//     res.json({ message: "Medicine updated successfully", updated });
//     } catch (err) {
//     res.status(400).json({ message: err.message });
//   }

// })

// //delete medicine
// router.delete("/:id", async (req, res) => {
//   try {
//     const deleted = await Medicine.findByIdAndDelete(req.params.id);
//     if (!deleted) return res.status(404).json({ message: "Medicine not found" });
//     res.json({ message: "Medicine deleted successfully" });
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// });

// module.exports = router;

// routes/medicineRoutes.js
const express = require("express");
const router = express.Router();
const Medicine = require("../models/medicineModel");

// Get all medicines
router.get("/all", async (req, res) => {
  try {
    const meds = await Medicine.find().sort({ name: 1 });
    res.json(meds);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
});


//add medicine
router.post ('/add', async(req,res)=>{
    try{
        const medicine = new Medicine(req.body);
        await medicine.save();
        res.status(201).json({message:"Medicine added successfully", medicine})
    }
    catch(err){
        res.status(400).json({message:err.message})
    }
});


// Search medicines (partial, case-insensitive). Optionally filter available only.
router.get("/search", async (req, res) => {
  try {
    const q = req.query.q || "";
    const onlyAvailable = req.query.available === "true";
    const regex = new RegExp(q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i");
    const filter = { name: regex };
    if (onlyAvailable) filter.status = "available";
    const meds = await Medicine.find(filter).limit(20);
    res.json(meds);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

// Update medicine (toggle status, update quantity etc.)
router.put("/:id", async (req, res) => {
  try {
    const { name, brand, category, dosage, quantity, price, expiryDate, status } = req.body;
    const med = await Medicine.findById(req.params.id);
    if (!med) return res.status(404).json({ message: "Medicine not found" });

    if (name !== undefined) med.name = name;
    if (brand !== undefined) med.brand = brand;
    if (category !== undefined) med.category = category;
    if (dosage !== undefined) med.dosage = dosage;
    if (quantity !== undefined) med.quantity = quantity;
    if (price !== undefined) med.price = price;
    if (expiryDate !== undefined) med.expiryDate = expiryDate;
    if (status !== undefined) med.status = status;

    await med.save();
    res.json({ message: "Medicine updated", medicine: med });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

//delete medicine
router.delete("/:id", async (req, res) => {
  try {
    const deleted = await Medicine.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: "Medicine not found" });
    res.json({ message: "Medicine deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});




module.exports = router;
