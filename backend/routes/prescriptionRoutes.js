
const express = require("express");
const router = express.Router();
const Appointment = require("../models/appointmentModel");
const Prescription = require("../models/prescriptionModel");
const Medicine = require("../models/medicineModel");
const Payment = require("../models/paymentModel");

// ================== CREATE PRESCRIPTION ==================
router.post("/", async (req, res) => {
  try {
    const {
      appointmentId,
      patientId,
      doctorId,
      symptoms,
      diagnosis,
      medicines = [],
      otherMedicines,
      labTests = [],
      otherLabtests,
    } = req.body;

    if (!appointmentId || !patientId || !doctorId || !symptoms || !diagnosis) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    const prescribed = [];
    for (const item of medicines) {
      const med = await Medicine.findById(item.medicineId);
      if (!med)
        return res.status(400).json({ message: `Medicine ${item.medicineId} not found` });
      if (med.quantity < item.quantity)
        return res.status(400).json({ message: `Insufficient stock for ${med.name}` });

      prescribed.push({
        medicineId: med._id,
        name: med.name,
        quantity: item.quantity,
        price: med.price,
      });
    }

    const prescribedLabTests = labTests.map((t) => ({
      labTestId: t.labTestId || t._id,
      testName: t.testName,
      price: t.price,
    }));

    const newPrescription = new Prescription({
      appointmentId,
      patientId,
      doctorId,
      symptoms,
      diagnosis,
      medicines: prescribed,
      otherMedicines,
      labTests: prescribedLabTests,
      otherLabtests,
    });

    await newPrescription.save();

    await Appointment.findByIdAndUpdate(appointmentId, { consulted: true });

    res.status(201).json({
      message: "Prescription saved and appointment marked consulted",
      prescription: newPrescription,
    });
  } catch (err) {
    console.error("Error adding prescription:", err.message);
    res.status(500).json({ message: "Error adding prescription", error: err.message });
  }
});

// ================== GET ALL PRESCRIPTIONS ==================
router.get("/", async (req, res) => {
  try {
    const prescriptions = await Prescription.find()
      .populate("patientId", "name regId dob phone")
      .populate("doctorId", "name specialization")
      .sort({ createdAt: -1 });
    res.json(prescriptions);
  } catch (err) {
    console.error("Error fetching prescriptions:", err.message);
    res.status(500).json({ message: "Server error", error: err.message });
  }
});




 router.get("/billing", async (req, res) => {
  try {
    const prescriptions = await Prescription.find()
      .populate("patientId", "regId name phone")
      .populate("doctorId", "name");

    const bills = prescriptions.map((p) => ({
      prescriptionId: p._id,
      patientRegId: p.patientId?.regId,
      patientName: p.patientId?.name,
      patientPhone: p.patientId?.phone,
      doctorName: p.doctorId?.name,
      totalAmount: p.totalAmount || 0,
      paymentDate: p.updatedAt,
      medicines: p.medicines.map((m) => ({
        name: m.name,
        quantity: m.quantity,
        price: m.price,
      })),
      dispensed: p.dispensed || false,
    }));

    res.json(bills);
  } catch (err) {
    console.error("Error fetching billing data:", err.message);
    res.status(500).json({ message: "Server error", error: err.message });
  }
});





// router.get("/lab", async (req, res) => {
//   try {
//     const prescriptions = await Prescription.find()
//       .populate("patientId", "regId name phone")
//       .populate("doctorId", "name")
//       .sort({ createdAt: -1 });

//     res.json(
//       prescriptions.map((p) => ({
//         patientId: p._id,
//         patientRegId: p.patientId?.regId,
//         patientName: p.patientId?.name,
//         patientPhone: p.patientId?.phone,
//         labTests: p.labTests || [],
//         dispensed: p.dispensed || false,
//         totalAmount: p.totalAmount || 0,
//       }))
//     );
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// });


// ================== LAB TECH: GET PRESCRIPTIONS FOR LAB ==================
router.get("/lab", async (req, res) => {
  try {
    const prescriptions = await Prescription.find()
      .populate("patientId", "regId name phone")
      .populate("doctorId", "name")
      .sort({ createdAt: -1 });

    res.json(
      prescriptions.map((p) => ({
        prescriptionId: p._id,        // ✅ send prescriptionId for frontend
        patientRegId: p.patientId?.regId,
        patientName: p.patientId?.name,
        patientPhone: p.patientId?.phone,
        labTests: p.labTests || [],
        dispensed: p.dispensed || false,
        totalAmount: p.totalAmount || 0,
      }))
    );
  } catch (err) {
    console.error("Error fetching lab prescriptions:", err.message);
    res.status(500).json({ error: err.message });
  }
});




// ================== GET PRESCRIPTIONS FOR A DOCTOR ==================
// router.get("/doctor/:doctorId", async (req, res) => {
//   try {
//     const { doctorId } = req.params;

//     const prescriptions = await Prescription.find({ doctorId })
//       .populate("patientId", "name regId dob phone")
//       .populate("doctorId", "name specialization")
//       .sort({ createdAt: -1 });

//     // Add isPaid field based on paymentStatus
//     const prescriptionsWithPayment = prescriptions.map((presc) => ({
//       ...presc.toObject(),
//       isPaid: presc.paymentStatus === "completed" || presc.paymentStatus === "cash",
//     }));

//     res.json(prescriptionsWithPayment);
//   } catch (err) {
//     console.error("Error fetching prescriptions for doctor:", err.message);
//     res.status(500).json({ message: "Server error", error: err.message });
//   }
// });
// //Get prescriptions by doctor
// router.get("/doctor/:doctorId", async (req, res) => {
//   try {
    
//     const prescriptions = await Prescription.find({ doctorId: req.params.doctorId })
//       .populate("patientId", "name email")
//       .populate("doctorId", "name specialization")
//       .populate("medicines.medicineId", "name dosage")
//       .populate("labTests.labTestId", "testName description");
//     res.json(prescriptions);
//   } catch (err) {
//     res.status(500).json({ message: "Error fetching prescriptions" });
//   }
// });

// GET prescriptions by doctor
// router.get("/doctor/:doctorId", async (req, res) => {
//   try {
//     const { doctorId } = req.params;

//     // Check if doctorId is provided
//     if (!doctorId) return res.status(400).json({ message: "Doctor ID is required" });

//     // Find prescriptions for this doctor
//     const prescriptions = await Prescription.find({ doctorId })
//       .populate("patientId", "name regId email phone")
//       .populate("doctorId", "name specialization")
//       .populate("medicines.medicineId", "name dosage status price") // populate medicine details
//       .populate("labTests.labTestId", "testName description price"); // populate lab test details

//     if (!prescriptions.length) {
//       return res.status(404).json({ message: "No prescriptions found for this doctor" });
//     }

//     // Map prescriptions to include safe fields
//     const result = prescriptions.map((presc) => ({
//       _id: presc._id,
//       date: presc.date,
//       dispensed: presc.dispensed || false,
//       paymentStatus: presc.paymentStatus || "pending",
//       totalAmount: presc.totalAmount || 0,
//       patientId: presc.patientId ? {
//         _id: presc.patientId._id,
//         name: presc.patientId.name,
//         regId: presc.patientId.regId,
//         email: presc.patientId.email,
//         phone: presc.patientId.phone,
//       } : null,
//       doctorId: presc.doctorId ? {
//         _id: presc.doctorId._id,
//         name: presc.doctorId.name,
//         specialization: presc.doctorId.specialization,
//       } : null,
//       medicines: presc.medicines.map((m) => ({
//         medicineId: m.medicineId ? m.medicineId._id : null,
//         name: m.name || m.medicineId?.name,
//         dosage: m.medicineId?.dosage || "N/A",
//         status: m.medicineId?.status || "unavailable",
//         quantity: m.quantity || 0,
//         price: m.price || m.medicineId?.price || 0,
//       })),
//       labTests: presc.labTests.map((t) => ({
//         labTestId: t.labTestId ? t.labTestId._id : null,
//         testName: t.testName || t.labTestId?.testName,
//         description: t.labTestId?.description || "",
//         price: t.price || t.labTestId?.price || 0,
//       })),
//       otherMedicines: presc.otherMedicines || "",
//       otherLabtests: presc.otherLabtests || "",
//     }));

//     res.json(result);
//   } catch (err) {
//     console.error("Error fetching prescriptions for doctor:", err.message);
//     res.status(500).json({ message: "Server error", error: err.message });
//   }
// });
// GET prescriptions by doctor
router.get("/doctor/:doctorId", async (req, res) => {
  try {
    const { doctorId } = req.params;

    if (!doctorId) return res.status(400).json({ message: "Doctor ID is required" });

    const prescriptions = await Prescription.find({ doctorId })
      .populate("patientId", "name regId email phone")      // patient details
      .populate("doctorId", "name specialization")         // doctor details
      .populate("medicines.medicineId", "name dosage status price") // medicine details
      .populate("labTests.labTestId", "testName description price") // lab test details
      .sort({ createdAt: -1 });

    if (!prescriptions.length) {
      return res.status(404).json({ message: "No prescriptions found for this doctor" });
    }

    // Map prescriptions to send safe, consistent fields
    const result = prescriptions.map((presc) => ({
      _id: presc._id,
      date: presc.date,
      dispensed: presc.dispensed || false,
      paymentStatus: presc.paymentStatus || "pending",
      totalAmount: presc.totalAmount || 0,
      patientId: presc.patientId
        ? {
            _id: presc.patientId._id,
            name: presc.patientId.name,
            regId: presc.patientId.regId,
            email: presc.patientId.email,
            phone: presc.patientId.phone,
          }
        : null,
      doctorId: presc.doctorId
        ? {
            _id: presc.doctorId._id,
            name: presc.doctorId.name,
            specialization: presc.doctorId.specialization,
          }
        : null,
      medicines: presc.medicines.map((m) => ({
        medicineId: m.medicineId?._id || null,
        name: m.name || m.medicineId?.name || "N/A",
        dosage: m.medicineId?.dosage || "N/A",
        status: m.medicineId?.status || "unavailable",
        quantity: m.quantity || 0,
        price: m.price || m.medicineId?.price || 0,
      })),
      labTests: presc.labTests.map((t) => ({
        labTestId: t.labTestId?._id || null,
        testName: t.testName || t.labTestId?.testName || "N/A",
        description: t.labTestId?.description || "",
        price: t.price || t.labTestId?.price || 0,
      })),
      otherMedicines: presc.otherMedicines || "",
      otherLabtests: presc.otherLabtests || "",
    }));

    res.json(result);
  } catch (err) {
    console.error("Error fetching prescriptions for doctor:", err.message);
    res.status(500).json({ message: "Server error", error: err.message });
  }
});





// ================== GET PRESCRIPTION BY ID ==================
router.get("/:id", async (req, res) => {
  try {
    const prescription = await Prescription.findById(req.params.id)
      .populate("patientId", "name regId dob phone")
      .populate("doctorId", "name specialization");

    if (!prescription) return res.status(404).json({ message: "Prescription not found" });

    res.json(prescription);
  } catch (err) {
    console.error("Error fetching prescription:", err.message);
    res.status(500).json({ message: "Server error", error: err.message });
  }
});







// ================== LAB TECH: GET PRESCRIPTIONS FOR LAB ==================
router.get("/:id/details", async (req, res) => {
  try {
    const prescription = await Prescription.findById(req.params.id)
      .populate("patientId", "regId name phone")
      .populate("doctorId", "name"); // ensures doctor name is populated

    if (!prescription) return res.status(404).json({ error: "Not found" });

    res.json({
      prescriptionId: prescription._id,
      patientName: prescription.patientId?.name || "N/A",
      patientRegId: prescription.patientId?.regId || "N/A",
      patientPhone: prescription.patientId?.phone || "N/A",
      doctorName: prescription.doctorId?.name || "N/A", // ← send doctorName
      labTests: prescription.labTests || [],
      totalAmount: prescription.totalAmount || 0,
      dispensed: prescription.dispensed || false,
      paymentStatus: prescription.paymentStatus || "pending",
    });
  } catch (err) {
    console.error("Error fetching prescription details:", err);
    res.status(500).json({ error: err.message });
  }
});













// // ---------------- GENERATE BILL & UPDATE STOCK (SAFE VERSION) ----------------
// router.post("/dispense/:id", async (req, res) => {
//   try {
//     const prescId = req.params.id;

//     // 1️⃣ Find the prescription and populate medicines
//     const prescription = await Prescription.findById(prescId).populate("medicines.medicineId");
//     if (!prescription) return res.status(404).json({ error: "Prescription not found" });

//     // 2️⃣ Check if already dispensed
//     if (prescription.dispensed)
//       return res.status(400).json({ error: "Prescription already dispensed" });

//     let totalAmount = 0;

//     // 3️⃣ Process only medicines with a valid medicineId
//     const validMeds = prescription.medicines.filter(med => med.medicineId?._id);

//     for (const med of validMeds) {
//       const quantity = Number(med.quantity) || 0;
//       const price = Number(med.price) || 0;

//       totalAmount += quantity * price;

//       // Update stock in Medicine collection
//       const medicineDoc = await Medicine.findById(med.medicineId._id);
//       if (medicineDoc) {
//         medicineDoc.quantity -= quantity;
//         if (medicineDoc.quantity < 0) medicineDoc.quantity = 0;
//         medicineDoc.status = medicineDoc.quantity > 0 ? "available" : "out-of-stock";
//         await medicineDoc.save();
//       }
//     }

//     // 4️⃣ Save total amount and mark as dispensed
//     prescription.totalAmount = totalAmount;
//     prescription.dispensed = true;
//     await prescription.save();

//     res.json({
//       message: "Prescription dispensed successfully",
//       prescription,
//       totalAmount,
//     });
//   } catch (err) {
//     console.error("Error generating bill:", err);
//     console.error(err.stack);
//     res.status(500).json({ error: "Server error generating bill", details: err.message });
//   }
// });







// // ---------------- GENERATE BILL (ALERT VERSION) ----------------
// router.post("/generate-bill/:id", async (req, res) => {
//   try {
//     const presc = await Prescription.findById(req.params.id);
//     if (!presc) return res.status(404).json({ error: "Prescription not found" });
//     if (presc.dispensed)
//       return res.status(400).json({ error: "Bill already generated" });

//     const total = presc.labTests.reduce((sum, t) => sum + t.price, 0);
//     presc.totalAmount = total;
//     presc.dispensed = true;
//     await presc.save();

//     res.json({ message: `Generated bill ₹${total}`, totalAmount: total });
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// });

// ---------------- PAYMENT ----------------
router.post("/pay/:id", async (req, res) => {
  try {
    const { method } = req.body; // cash or upi
    const presc = await Prescription.findById(req.params.id);
    if (!presc) return res.status(404).json({ error: "Prescription not found" });

    presc.paymentStatus = "completed";
    presc.paymentMethod = method;
    await presc.save();

    res.json({ message: `Payment completed via ${method}` });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});




// ---------------- GET PRESCRIPTION BILL ----------------
router.get("/:id/bill", async (req, res) => {
  try {
    const prescription = await Prescription.findById(req.params.id)
      .populate("patientId", "regId name phone")
      .populate("doctorId", "name specialization");

    if (!prescription) return res.status(404).json({ message: "Prescription not found" });

    res.json({
      patientRegId: prescription.patientId?.regId,
      patientName: prescription.patientId?.name,
      patientPhone: prescription.patientId?.phone,
      doctorName: prescription.doctorId?.name,
      medicines: prescription.medicines || [],
      otherMedicines: prescription.otherMedicines || "",
      labTests: prescription.labTests || [],
      otherLabtests: prescription.otherLabtests || "",
      totalAmount: prescription.totalAmount || 0,
      paymentStatus: prescription.paymentStatus || "pending",
      paymentMethod: prescription.paymentMethod || "N/A", 
      dispensed: prescription.dispensed || false,
      paymentDate: prescription.updatedAt,
    });
  } catch (err) {
    console.error("Error fetching prescription bill:", err.message);
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

// ---------------- PAYMENT STATUS ----------------
router.get("/payment/status/:id", async (req, res) => {
  try {
    const payment = await Payment.findOne({ refId: req.params.id, refType: "prescription" });
    res.json({ payment });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
});




// ================== UPDATE PAYMENT ==================
router.put("/:id/pay", async (req, res) => {
  try {
    const { method, paymentId } = req.body; // method: "cash" or "upi"
    const prescription = await Prescription.findById(req.params.id);

    if (!prescription)
      return res.status(404).json({ message: "Prescription not found" });

    // Store actual payment method
    prescription.paymentMethod = method; // "cash" or "upi"
    prescription.paymentStatus = "completed"; // still keep status as completed
    if (paymentId) prescription.paymentId = paymentId;

    await prescription.save();
    res.json({ message: "Payment updated successfully", prescription });
  } catch (err) {
    console.error("Error updating payment:", err.message);
    res.status(500).json({ message: "Server error", error: err.message });
  }
});





// ---------------- FULL BILLING ----------------
router.get("/billing/full", async (req, res) => {
  try {
    const prescriptions = await Prescription.find()
      .populate("patientId", "regId name phone")
      .populate("doctorId", "name");

    const bills = prescriptions.map((p) => ({
      prescriptionId: p._id,
      patientRegId: p.patientId?.regId,
      patientName: p.patientId?.name,
      patientPhone: p.patientId?.phone,
      doctorName: p.doctorId?.name,
      totalAmount: p.totalAmount || 0,
      labTests: p.labTests || [],
      paymentStatus: p.paymentStatus || "pending",
      dispensed: p.dispensed || false,
    }));

    res.json(bills);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
router.post("/bill/:id", async (req, res) => {
  try {
    const presc = await Prescription.findById(req.params.id).populate("medicines.medicineId");
    if (!presc) return res.status(404).json({ error: "Prescription not found" });
    if (presc.dispensed) return res.status(400).json({ error: "Bill already generated" });

    let totalAmount = 0;

    // Medicines
    for (const med of presc.medicines) {
      totalAmount += med.quantity * med.price;
      const medDoc = await Medicine.findById(med.medicineId);
      if (medDoc) {
        medDoc.quantity -= med.quantity;
        if (medDoc.quantity < 0) medDoc.quantity = 0;
        medDoc.status = medDoc.quantity > 0 ? "available" : "out-of-stock";
        await medDoc.save();
      }
    }

    // Lab Tests
    totalAmount += presc.labTests.reduce((sum, t) => sum + (t.price || 0), 0);

    presc.totalAmount = totalAmount;
    presc.dispensed = true;
    await presc.save();

    res.json({ message: "Bill generated", totalAmount, prescription: presc });
  } catch (err) {
    console.error("Billing error:", err);
    res.status(500).json({ error: err.message });
  }
});



module.exports = router;
