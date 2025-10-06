// const express = require("express");
// const router = express.Router();
// const LabTest = require("../models/labTestModel");

// // Add new lab test
// router.post("/add", async (req, res) => {
//   try {
//     const { testName, price, sample } = req.body;
//     if (!testName || !price || !sample) {
//       return res.status(400).json({ message: "All fields are required" });
//     }

//     const newTest = new LabTest({ testName, price, sample });
//     await newTest.save();

//     res.status(201).json({ message: "Lab test added successfully", labTest: newTest });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: "Server error", error: err.message });
//   }
// });

// // Get all lab tests
// router.get("/", async (req, res) => {
//   try {
//     const tests = await LabTest.find().sort({ createdAt: -1 });
//     res.json(tests);
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: "Server error", error: err.message });
//   }
// });




// router.post("/labbill/:id", async (req, res) => {
//   const prescription = await Prescription.findById(req.params.id);
//   if (!prescription) return res.status(404).json({ message: "Not found" });

//   const totalAmount = prescription.labTests.reduce(
//     (sum, test) => sum + (test.price || 0),
//     0
//   );

//   res.json({ message: "Lab bill generated", totalAmount, prescription });
// });



// // Update a test
// router.put("/:id", async (req, res) => {
//   try {
//     const { testName, price, sample } = req.body;
//     const updatedTest = await LabTest.findByIdAndUpdate(
//       req.params.id,
//       { testName, price, sample },
//       { new: true }
//     );
//     res.json({ message: "Lab test updated successfully", labTest: updatedTest });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: "Server error", error: err.message });
//   }
// });

// // Delete a test
// router.delete("/:id", async (req, res) => {
//   try {
//     await LabTest.findByIdAndDelete(req.params.id);
//     res.json({ message: "Lab test deleted successfully" });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: "Server error", error: err.message });
//   }
// });


// module.exports = router;


const express = require("express");
const router = express.Router();
const LabTest = require("../models/labTestModel");
const Prescription = require("../models/prescriptionModel");
const Payment = require("../models/paymentModel");

// ------------------------------
// 📌 Add new lab test
// ------------------------------
router.post("/add", async (req, res) => {
  try {
    const { testName, price, sample } = req.body;
    if (!testName || !price || !sample) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const newTest = new LabTest({ testName, price, sample });
    await newTest.save();

    res.status(201).json({
      message: "Lab test added successfully",
      labTest: newTest,
    });
  } catch (err) {
    console.error("Error adding lab test:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

// ------------------------------
// 📌 Get all lab tests
// ------------------------------
router.get("/", async (req, res) => {
  try {
    const tests = await LabTest.find().sort({ createdAt: -1 });
    res.json(tests);
  } catch (err) {
    console.error("Error fetching lab tests:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

// ------------------------------
// 📌 Generate bill for a prescription's lab tests
// ------------------------------
router.post("/labbill/:id", async (req, res) => {
  try {
    const prescription = await Prescription.findById(req.params.id).populate("labTests");
    if (!prescription) {
      return res.status(404).json({ message: "Prescription not found" });
    }

    const totalAmount = prescription.labTests.reduce(
      (sum, test) => sum + (test.price || 0),
      0
    );

    prescription.totalAmount = totalAmount;
    await prescription.save();

    res.json({
      message: "Lab bill generated",
      totalAmount,
      prescription,
    });
  } catch (err) {
    console.error("Error generating lab bill:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

// ------------------------------
// 📌 Update a test
// ------------------------------
router.put("/:id", async (req, res) => {
  try {
    const { testName, price, sample } = req.body;
    const updatedTest = await LabTest.findByIdAndUpdate(
      req.params.id,
      { testName, price, sample },
      { new: true }
    );
    if (!updatedTest) {
      return res.status(404).json({ message: "Lab test not found" });
    }
    res.json({ message: "Lab test updated successfully", labTest: updatedTest });
  } catch (err) {
    console.error("Error updating lab test:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

// ------------------------------
// 📌 Delete a test
// ------------------------------
router.delete("/:id", async (req, res) => {
  try {
    const deletedTest = await LabTest.findByIdAndDelete(req.params.id);
    if (!deletedTest) {
      return res.status(404).json({ message: "Lab test not found" });
    }
    res.json({ message: "Lab test deleted successfully" });
  } catch (err) {
    console.error("Error deleting lab test:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

// ------------------------------
// 📌 Get all paid lab bills
// ------------------------------
// router.get("/billing", async (req, res) => {
//   try {
//     const payments = await Payment.find({
//       status: { $in: ["completed", "cash"] },
//       refType: "lab",
//     })
//       .populate({
//         path: "refId",
//         model: "Prescription",
//         populate: [
//           { path: "patientId", select: "name regId phone" },
//           { path: "doctorId", select: "name specialization" },
//         ],
//       })
//       .sort({ paidAt: -1 });

//     const billingData = payments.map((p) => ({
//       _id: p._id,
//       prescriptionId: p.refId?._id,
//       patientRegId: p.refId?.patientId?.regId,
//       patientName: p.refId?.patientId?.name,
//       doctorName: p.refId?.doctorId?.name,
//       labTests: p.refId?.labTests || [],
//       totalAmount: p.refId?.totalAmount,
//       paymentDate: p.paidAt,
//       paymentMethod: p.method,
//     }));

//     res.json(billingData);
//   } catch (err) {
//     console.error("Error fetching billing:", err);
//     res.status(500).json({ message: "Error fetching lab billing", error: err.message });
//   }
// });












router.get("/billing", async (req, res) => {
  try {
    const payments = await Payment.find({ status: { $in: ["completed", "cash"] }, refType: "lab" })
      .populate({
        path: "refId",
        model: "Prescription",
        populate: [
          { path: "patientId", select: "name regId phone" },
          { path: "doctorId", select: "name specialization" },
        ],
        options: { lean: true },
      })
      .sort({ paidAt: -1 });

    const billingData = payments.map(p => ({
      _id: p._id,
      prescriptionId: p.refId?._id || null,
      patientRegId: p.refId?.patientId?.regId || "N/A",
      patientName: p.refId?.patientId?.name || "N/A",
      doctorName: p.refId?.doctorId?.name || "N/A",
      labTests: p.refId?.labTests || [],
      totalAmount: p.refId?.totalAmount || 0,
      paymentDate: p.paidAt || p.createdAt,
      paymentMethod: p.method || "N/A",
    }));

    res.json(billingData);
  } catch (err) {
    console.error("Error fetching lab billing:", err.message);
    res.status(500).json({ message: "Server error fetching lab billing", error: err.message });
  }
});


// ------------------------------
// 📌 Get a single lab bill by prescription ID
// ------------------------------
router.get("/:id/bill", async (req, res) => {
  try {
    const prescription = await Prescription.findById(req.params.id)
      .populate("patientId", "name regId phone")
      .populate("doctorId", "name specialization")
      .populate("labTests");

    if (!prescription) {
      return res.status(404).json({ message: "Prescription not found" });
    }

    res.json({
      patientRegId: prescription.patientId?.regId,
      patientName: prescription.patientId?.name,
      doctorName: prescription.doctorId?.name,
      labTests: prescription.labTests,
      totalAmount: prescription.totalAmount,
      paymentMethod: prescription.paymentStatus,
      paymentDate: prescription.updatedAt,
    });
  } catch (err) {
    console.error("Error fetching bill:", err);
    res.status(500).json({ message: "Error fetching bill", error: err.message });
  }
});

module.exports = router;
