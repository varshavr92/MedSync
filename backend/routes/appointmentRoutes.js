// // const express = require ('express')
// // const router = express.Router()
// // const Appointment = require ('../models/appointmentModel')
// // const Doctor = require('../models/doctorModel')
// // const Patient = require ('../models/patientModel')
// // const { Query } = require('mongoose')

// // //search patient by regID pr phone 

// // router.get('/search' , async(req,res)=>{
// //     try{
// //         const {query} = req.query
// //         if(!query){
// //             return res.status(400).json({message:"Enter regId or phone"})
// //         }
// //         const patient = await Patient.findOne({
// //             $or :[{regId :query} ,{phone:query}]
// //         })
// //         if(!patient){
// //             return res.status(400).json({message: "Patient not found"})
// //         }
// //         res.json(patient)
// //     }catch(err){
// //         res.status(404).json({message:"Error searching patient"})
// //     }
// // })

// //get Doctors list

// // router.get('/doctors', async(req,res)=>{
// //     try{
// //         const doctors = await Doctor.find({role:"Doctor"})
// //         res.json(doctors)
// //     }catch(err){
// //         res.status(404).json({message: "Error fetching doctors"})
// //     }
// // })

// // //create new appointment

// // router.post('/', async(req,res)=>{
// //     try{
// //         const {patientId , doctorId , appointmentDate, appointmentTime, regFee, consultFee}= req.body;
// //         if(!patientId || !doctorId || !appointmentDate || !appointmentTime ){
// //             return res.status(400).json({message:"All fields are required"})
// //         }
// //         const total = Number(regFee|| 0 ) + Number (consultFee ||0);
// //         const newAppointment = new Appointment({patientId,doctorId,appointmentDate , appointmentTime ,regFee,consultFee,total })
// //         await newAppointment.save()
// //         return res.status(201).json({message:"Appointment addedd successfully", appointment:newAppointment})
// //     }catch(err){
// //         res.status(404).json({message:"Error booking appointment"})
// //     }
// // });


// // //get all appointments

// // router.get('/', async(req,res)=>{
// //     try{
// //         const appointments = await Appointment.find()
// //         .populate("patientId"  , "name dob phone")
// //         .populate("doctorId", "specialization");
// //         res.json(appointments);
// //     }catch(err){
// //         res.status(404).json({message :"Error fetching appointments"})

// //     }
// // })

// // module.exports = router;

// ///////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// // const express = require("express");
// // const router = express.Router();
// // const Appointment = require("../models/appointmentModel");
// // const Doctor = require("../models/doctorModel");
// // const Patient = require("../models/patientModel");

// // // ✅ Get Doctors list
// // router.get("/doctors", async (req, res) => {
// //   try {
// //     const doctors = await Doctor.find({ role: "Doctor" });
// //     res.json(doctors);
// //   } catch (err) {
// //     res.status(500).json({ message: "Error fetching doctors", error: err.message });
// //   }
// // });

// // // ✅ Create new appointment
// // router.post("/", async (req, res) => {
// //   try {
// //     const { patientId, doctorId, appointmentDate, appointmentTime, regFee, consultFee } = req.body;

// //     if (!patientId || !doctorId || !appointmentDate || !appointmentTime) {
// //       return res.status(400).json({ message: "All fields are required" });
// //     }

// //     const total = Number(regFee || 0) + Number(consultFee || 0);

// //     const newAppointment = new Appointment({
// //       patientId,
// //       doctorId,
// //       appointmentDate,
// //       appointmentTime,
// //       regFee,
// //       consultFee,
// //       total,
// //     });

// //     await newAppointment.save();
// //     return res.status(201).json({ message: "Appointment added successfully", appointment: newAppointment });
// //   } catch (err) {
// //     res.status(500).json({ message: "Error booking appointment", error: err.message });
// //   }
// // });

// // // ✅ Get all appointments (admin/receptionist use)
// // router.get("/", async (req, res) => {
// //   try {
// //     const appointments = await Appointment.find()
// //       .populate("patientId", "name dob phone regId")
// //       .populate("doctorId", "name specialization");

// //     res.json(appointments);
// //   } catch (err) {
// //     res.status(500).json({ message: "Error fetching appointments", error: err.message });
// //   }
// // });

// // // ✅ Get appointments for a specific doctor
// // router.get("/doctor/:doctorId", async (req, res) => {
// //   try {
// //     const appointments = await Appointment.find({ doctorId: req.params.doctorId })
// //       .populate("patientId", "name dob phone regId")
// //       .populate("doctorId", "name specialization");

// //     if (!appointments || appointments.length === 0) {
// //       return res.status(404).json({ message: "No appointments found for this doctor" });
// //     }

// //     res.json(appointments);
// //   } catch (err) {
// //     res.status(500).json({ message: "Error fetching doctor appointments", error: err.message });
// //   }
// // });

// // module.exports = router;
// //////////////////////////////////////////////////////////////////////////////////////////////////////////////////////


// // const express = require("express");
// // const router = express.Router();
// // const Prescription = require("../models/prescriptionModel");

// // // ✅ Create prescription
// // router.post("/", async (req, res) => {
// //   try {
// //     const { appointmentId, patientId, doctorId, symptoms, diagnosis, medicines } = req.body;

// //     if (!appointmentId || !patientId || !doctorId || !symptoms || !diagnosis || !medicines) {
// //       return res.status(400).json({ message: "All fields are required" });
// //     }

// //     const newPrescription = new Prescription({
// //       appointmentId,
// //       patientId,
// //       doctorId,
// //       symptoms,
// //       diagnosis,
// //       medicines,
// //     });

// //     await newPrescription.save();

// //     res.status(201).json({ message: "Prescription saved successfully", prescription: newPrescription });
// //   } catch (err) {
// //     res.status(500).json({ message: "Error adding prescription", error: err.message });
// //   }
// // });

// // // ✅ Get prescriptions by doctor
// // router.get("/doctor/:doctorId", async (req, res) => {
// //   try {
// //     const prescriptions = await Prescription.find({ doctorId: req.params.doctorId })
// //       .populate("patientId", "name regId dob")
// //       .populate("doctorId", "name specialization");

// //     res.json(prescriptions);
// //   } catch (err) {
// //     res.status(500).json({ message: "Error fetching prescriptions", error: err.message });
// //   }
// // });

// // module.exports = router;






// const express = require("express");
// const router = express.Router();
// const Appointment = require("../models/appointmentModel");
// const Doctor = require("../models/doctorModel");
// const Patient = require("../models/patientModel");

// // ------------------ Get all doctors ------------------
// router.get("/doctors", async (req, res) => {
//   try {
//     const doctors = await Doctor.find({ role: "Doctor" });
//     res.json(doctors);
//   } catch (err) {
//     res.status(500).json({ message: "Error fetching doctors", error: err.message });
//   }
// });

// // ------------------ Create new appointment ------------------
// router.post("/", async (req, res) => {
//   try {
//     const { patientId, doctorId, appointmentDate, appointmentTime, regFee, consultFee } = req.body;

//     if (!patientId || !doctorId || !appointmentDate || !appointmentTime) {
//       return res.status(400).json({ message: "All fields are required" });
//     }

//     const total = Number(regFee || 0) + Number(consultFee || 0);

//     const newAppointment = new Appointment({
//       patientId,
//       doctorId,
//       appointmentDate,
//       appointmentTime,
//       regFee,
//       consultFee,
//       total,
//     });

//     await newAppointment.save();
//     return res.status(201).json({ message: "Appointment added successfully", appointment: newAppointment });
//   } catch (err) {
//     res.status(500).json({ message: "Error booking appointment", error: err.message });
//   }
// });

// // ------------------ Get all appointments ------------------
// router.get("/", async (req, res) => {
//   try {
//     const appointments = await Appointment.find()
//       .populate("patientId", "name dob phone regId")
//       .populate("doctorId", "name specialization");
//     res.json(appointments);
//   } catch (err) {
//     res.status(500).json({ message: "Error fetching appointments", error: err.message });
//   }
// });

// // ------------------ Get appointments for a specific doctor ------------------
// router.get("/doctor/:doctorId", async (req, res) => {
//   try {
//     const appointments = await Appointment.find({ doctorId: req.params.doctorId })
//       .populate("patientId", "name dob phone regId")
//       .populate("doctorId", "name specialization");

//     if (!appointments || appointments.length === 0) {
//       return res.status(404).json({ message: "No appointments found for this doctor" });
//     }

//     res.json(appointments);
//   } catch (err) {
//     res.status(500).json({ message: "Error fetching doctor appointments", error: err.message });
//   }
// });

// module.exports = router;






// const express = require("express");
// const router = express.Router();
// const Appointment = require("../models/appointmentModel");
// const Doctor = require("../models/doctorModel");
// const Patient = require("../models/patientModel");

// // ------------------- GET ALL DOCTORS -------------------
// router.get("/doctors", async (req, res) => {
//   try {
//     const doctors = await Doctor.find({ role: "Doctor" }); // Only fetch doctors
//     res.json(doctors);
//   } catch (err) {
//     console.error("Error fetching doctors:", err);
//     res.status(500).json({ message: "Error fetching doctors", error: err.message });
//   }
// });

// // ------------------- CREATE NEW APPOINTMENT -------------------
// router.post("/", async (req, res) => {
//   try {
//     const { patientId, doctorId, appointmentDate, appointmentTime, regFee, consultFee } = req.body;

//     // Validate required fields
//     if (!patientId || !doctorId || !appointmentDate || !appointmentTime) {
//       return res.status(400).json({ message: "All fields are required" });
//     }

//     // Validate patient and doctor exist
//     const patient = await Patient.findById(patientId);
//     if (!patient) return res.status(404).json({ message: "Patient not found" });

//     const doctor = await Doctor.findById(doctorId);
//     if (!doctor) return res.status(404).json({ message: "Doctor not found" });

//     const total = Number(regFee || 0) + Number(consultFee || 0);

//     const newAppointment = new Appointment({
//       patientId,
//       doctorId,
//       appointmentDate,
//       appointmentTime,
//       regFee,
//       consultFee,
//       total,
//     });

//     await newAppointment.save();
//     res.status(201).json({ message: "Appointment added successfully", appointment: newAppointment });
//   } catch (err) {
//     console.error("Error booking appointment:", err);
//     res.status(500).json({ message: "Error booking appointment", error: err.message });
//   }
// });

// // ------------------- GET ALL APPOINTMENTS (ADMIN/RECEPTIONIST) -------------------
// router.get("/", async (req, res) => {
//   try {
//     const appointments = await Appointment.find()
//       .populate("patientId", "name dob phone regId")
//       .populate("doctorId", "name specialization");

//     res.json(appointments);
//   } catch (err) {
//     console.error("Error fetching appointments:", err);
//     res.status(500).json({ message: "Error fetching appointments", error: err.message });
//   }
// });

// // ------------------- GET APPOINTMENTS FOR SPECIFIC DOCTOR -------------------
// router.get("/doctor/:doctorId", async (req, res) => {
//   try {
//     const doctorId = req.params.doctorId;
//     const appointments = await Appointment.find({ doctorId })
//       .populate("patientId", "name dob phone regId")
//       .populate("doctorId", "name specialization");

//     if (!appointments || appointments.length === 0) {
//       return res.status(404).json({ message: "No appointments found for this doctor" });
//     }

//     res.json(appointments);
//   } catch (err) {
//     console.error("Error fetching doctor appointments:", err);
//     res.status(500).json({ message: "Error fetching doctor appointments", error: err.message });
//   }
// });

// module.exports = router;




const express = require("express");
const router = express.Router();
const Appointment = require("../models/appointmentModel");
const Doctor = require("../models/doctorModel");
const Patient = require("../models/patientModel");
const Payment = require('../models/paymentModel')

// ------------------- CREATE NEW APPOINTMENT -------------------
router.post("/", async (req, res) => {
  try {
    const { patientId, doctorId, appointmentDate, appointmentTime, regFee, consultFee } = req.body;

    // Validate required fields
    if (!patientId || !doctorId || !appointmentDate || !appointmentTime) {
      return res.status(400).json({ message: "All fields are required" });
    }

    // Validate patient and doctor exist
    const patient = await Patient.findById(patientId);
    if (!patient) return res.status(404).json({ message: "Patient not found" });

    const doctor = await Doctor.findById(doctorId);
    if (!doctor) return res.status(404).json({ message: "Doctor not found" });

    const total = Number(regFee || 0) + Number(consultFee || 0);



    // ------------- DAILY TOKEN LOGIC -------------
    const startOfDay = new Date(appointmentDate);
    startOfDay.setHours(0, 0, 0, 0);

    const endOfDay = new Date(appointmentDate);
    endOfDay.setHours(23, 59, 59, 999);

    const todayAppointments = await Appointment.find({
  appointmentDate: { $gte: startOfDay, $lte: endOfDay }
}).sort({ createdAt: 1 });

const tokenNumber = todayAppointments.length + 1;

    // const tokenNumber = todayAppointmentsCount + 1;




    const newAppointment = new Appointment({
      patientId,
      doctorId,
      appointmentDate,
      appointmentTime,
      regFee,
      consultFee,
      total,
      tokenNumber
    });

    // Create payment for this appointment
const newPayment = new Payment({
  refId: newAppointment._id,
  refType: "appointment",
  amount: total,
  method: "cash", // or get from frontend
  status: "completed",
  paidAt: new Date()
});

    await newAppointment.save();
    res.status(201).json({ message: "Appointment booked successfully", appointment: newAppointment });
  } catch (err) {
    console.error("Error booking appointment:", err);
    res.status(500).json({ message: "Error booking appointment", error: err.message });
  }
});




 
 router.get("/doctor/:appointmentId/bill", async (req, res) => {
  try {
    const { appointmentId } = req.params;

    const appointment = await Appointment.findById(appointmentId)
      .populate("patientId", "regId name phone")
      .populate("doctorId", "name specialization")
      .populate({
        path: "prescriptions", // Assuming you store prescriptions in Appointment
        populate: { path: "medicines.medicineId", select: "name price" }
      });

    if (!appointment) {
      return res.status(404).json({ message: "Appointment not found" });
    }

    // Find payment
    const payment = await Payment.findOne({
      refId: appointmentId,
      refType: "appointment",
      status: { $in: ["completed", "cash"] }
    });

    // Prepare medicine details
    const medicineDetails = appointment.prescriptions?.map((p) => ({
      name: p.medicineId.name,
      quantity: p.quantity,
      price: p.medicineId.price,
      total: p.quantity * p.medicineId.price,
    })) || [];

    res.json({
      tokenNumber: appointment.tokenNumber,
      patientName: appointment.patientId.name,
      patientRegId: appointment.patientId.regId,
      patientPhone: appointment.patientId.phone,
      doctorName: appointment.doctorId.name,
      doctorSpecialization: appointment.doctorId.specialization,
      appointmentDate: appointment.appointmentDate,
      appointmentTime: appointment.appointmentTime,
      regFee: appointment.regFee,
      consultFee: appointment.consultFee,
      total: appointment.total,
      paidAt: payment?.paidAt,
      paymentMethod: payment?.method,
      medicines: medicineDetails,
    });
  } catch (err) {
    console.error("Error fetching doctor bill:", err);
    res.status(500).json({ message: "Error fetching bill", error: err.message });
  }
});



// ------------------- GET ALL APPOINTMENTS FOR A DOCTOR -------------------
router.get("/doctor/:doctorId", async (req, res) => {
  try {
    const { doctorId } = req.params;
    const appointments = await Appointment.find({ doctorId })
      .populate("patientId", "name dob regId phone")
      .populate("doctorId", "name specialization");

    res.json(appointments);
  } catch (err) {
    console.error("Error fetching doctor appointments:", err);
    res.status(500).json({ message: "Error fetching doctor appointments", error: err.message });
  }
});


// ------------------- GET BILL FOR ONE APPOINTMENT -------------------
router.get("/:appointmentId/bill", async (req, res) => {
  try {
    const { appointmentId } = req.params;

    const appointment = await Appointment.findById(appointmentId)
      .populate("patientId", "regId name phone")
      .populate("doctorId", "name specialization");

    if (!appointment) {
      return res.status(404).json({ message: "Appointment not found" });
    }

    // Find payment for this appointment
    const payment = await Payment.findOne({ refId: appointmentId, refType: "appointment", status: { $in: ["completed", "cash"] } });

    res.json({
      tokenNumber: appointment.tokenNumber,
      patientRegId: appointment.patientId?.regId,
      patientName: appointment.patientId?.name,
      patientPhone: appointment.patientId?.phone,
      doctorName: appointment.doctorId?.name,
      doctorSpecialization: appointment.doctorId?.specialization,
      appointmentDate: appointment.appointmentDate,
      appointmentTime: appointment.appointmentTime,
      regFee: appointment.regFee,
      consultFee: appointment.consultFee,
      total: appointment.total,
      paidAt: payment?.paidAt,
      paymentMethod: payment?.method,
    });
  } catch (err) {
    console.error("Error fetching appointment bill:", err);
    res.status(500).json({ message: "Error fetching bill", error: err.message });
  }
});


// ------------------- GET ALL APPOINTMENTS (Optional for admin) -------------------
router.get("/", async (req, res) => {
  try {
    const appointments = await Appointment.find()
      .populate("patientId", "name dob regId phone")
      .populate("doctorId", "name specialization");

    res.json(appointments);
  } catch (err) {
    console.error("Error fetching appointments:", err);
    res.status(500).json({ message: "Error fetching appointments", error: err.message });
  }
});


router.get("/billing", async (req, res) => {
  try {
    // Fetch all payments for appointments that are completed or cash
    const payments = await Payment.find({
      refType: "appointment",
      status: { $in: ["completed", "cash"] }
    }).populate({
      path: "refId",
      model: "appointments",          // explicitly define model
      populate: [
        { path: "patientId", model: "patients", select: "regId name phone" },
        { path: "doctorId", model: "Doctor", select: "name" }
      ]
    });

    const billingData = payments.map((p) => ({
      _id: p._id,
      appointmentId: p.refId?._id,
      tokenNumber: p.refId?.tokenNumber || "N/A",
      patientRegId: p.refId?.patientId?.regId || "N/A",
      patientName: p.refId?.patientId?.name || "N/A",
      patientPhone: p.refId?.patientId?.phone || "N/A",
      bookedDate: p.refId?.appointmentDate || null,
      doctorName: p.refId?.doctorId?.name || "N/A",
      amountPaid: p.amount,
      paymentDate: p.paidAt ||p.createdAt || null,
      paymentMethod: p.method || "N/A",
    }));

    res.json(billingData);
  } catch (err) {
    console.error("Error fetching billing data:", err);
    res.status(500).json({ message: "Error fetching billing data", error: err.message });
  }
});

// Get bill for a specific appointment (doctor view)



module.exports = router;
