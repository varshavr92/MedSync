// // const express = require('express');
// // const router = express.Router();
// // const Doctor = require('../models/doctorModel');

// // // Get all doctors
// // router.get('/', async (req, res) => {
// //   try {
// //     const doctors = await Doctor.find();
// //     res.json(doctors);
// //   } catch (err) {
// //     res.status(404).json({ message: "Error fetching doctors" });
// //   }
// // });



// // router.get('/doctor/:doctorId', async(req,res)=>{
// //     try{
// //         const appointments = await Appointment.find({ doctorId: req.params.doctorId })
// //         .populate("patientId", "name regId dob")
// //         .populate("doctorId", "name specialization");
// //         res.json(appointments)
// //     } catch(err){
// //         res.status(400).json({message:"Error fetching appointments", error: err.message})
// //     }
// // });


// // module.exports = router;












// const express = require("express");
// const router = express.Router();
// const Doctor = require("../models/doctorModel");

// // Get all doctors
// router.get("/", async (req, res) => {
//   try {
//     const doctors = await Doctor.find({ role: "Doctor" });
//     res.json(doctors);
//   } catch (err) {
//     res.status(500).json({ message: "Error fetching doctors", error: err.message });
//   }
// });

// module.exports = router;











// const express = require("express");
// const router = express.Router();
// const Doctor = require("../models/doctorModel");

// // GET all doctors
// router.get("/", async (req, res) => {
//   try {
//     // Only fetch users with role "Doctor"
//     const doctors = await Doctor.find({ role: "Doctor" }).select("_id name specialization");
//     res.json(doctors);
//   } catch (err) {
//     console.error("Error fetching doctors:", err);
//     res.status(500).json({ message: "Error fetching doctors", error: err.message });
//   }
// });

// module.exports = router;




const express = require("express");
const router = express.Router();
const Doctor = require("../models/doctorModel");

// GET all doctors
router.get("/", async (req, res) => {
  try {
    const doctors = await Doctor.find().select("_id name specialization");
    res.json(doctors);
  } catch (err) {
    console.error("Error fetching doctors:", err);
    res.status(500).json({ message: "Error fetching doctors", error: err.message });
  }
});

module.exports = router;
