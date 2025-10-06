// // // routes/paymentRoutes.js
// // require('dotenv').config();
// // const express = require('express');
// // const router = express.Router();
// // const Razorpay = require('razorpay');
// // const crypto = require('crypto');

// // const Payment = require('../models/paymentModel');

// // const razorpay = new Razorpay({
// //   key_id: process.env.RAZORPAY_KEY_ID,
// //   key_secret: process.env.RAZORPAY_KEY_SECRET
// // });

// // // Create an order (server-side) and store a pending Payment doc
// // router.post('/create-order', async (req, res) => {
// //   try {
// //     const { amount, currency = 'INR', refId, refType } = req.body;
// //     if (!amount || !refId || !refType) {
// //       return res.status(400).json({ message: 'Missing required fields: amount, refId, refType' });
// //     }

// //     const options = {
// //       amount: Math.round(Number(amount) * 100), // amount in paise
// //       currency,
// //       receipt: `rcpt_${Date.now()}`,
// //       payment_capture: 1
// //     };

// //     const order = await razorpay.orders.create(options);

// //     // create payment doc (pending)
// //     const payment = await Payment.create({
// //       refId,
// //       refType,
// //       amount,
// //       currency,
// //       razorpayOrderId: order.id,
// //       status: 'pending'
// //     });

// //     res.json({ order, payment, key: process.env.RAZORPAY_KEY_ID });
// //   } catch (err) {
// //     console.error('Create order error', err);
// //     res.status(500).json({ message: 'Server error', error: err.message });
// //   }
// // });

// // // Verify payment signature (server-side)
// // router.post('/verify', async (req, res) => {
// //   try {
// //     const { razorpay_order_id, razorpay_payment_id, razorpay_signature, paymentId } = req.body;
// //     if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature || !paymentId) {
// //       return res.status(400).json({ message: 'Missing required verification fields' });
// //     }

// //     // verify signature
// //     const generated_signature = crypto
// //       .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
// //       .update(razorpay_order_id + '|' + razorpay_payment_id)
// //       .digest('hex');

// //     if (generated_signature !== razorpay_signature) {
// //       return res.status(400).json({ message: 'Invalid signature' });
// //     }

// //     const payment = await Payment.findByIdAndUpdate(
// //       paymentId,
// //       {
// //         status: 'completed',
// //         method: 'UPI',
// //         razorpayOrderId: razorpay_order_id,
// //         razorpayPaymentId: razorpay_payment_id,
// //         razorpaySignature: razorpay_signature,
// //         paidAt: new Date()
// //       },
// //       { new: true }
// //     );

// //     res.json({ message: 'Payment verified', payment });
// //   } catch (err) {
// //     console.error('Verify error', err);
// //     res.status(500).json({ message: 'Server error', error: err.message });
// //   }
// // });

// // // Mark as Cash (no external gateway)
// // router.post('/cash', async (req, res) => {
// //   try {
// //     const { refId, refType, amount } = req.body;
// //     if (!refId || !refType) return res.status(400).json({ message: 'Missing refId/refType' });

// //     const payment = await Payment.create({
// //       refId,
// //       refType,
// //       amount: amount || 0,
// //       method: 'CASH',
// //       status: 'cash',
// //       paidAt: new Date()
// //     });

// //     res.json({ message: 'Marked as cash payment', payment });
// //   } catch (err) {
// //     console.error('Cash error', err);
// //     res.status(500).json({ message: 'Server error', error: err.message });
// //   }
// // });

// // // Get latest payment status for a ref
// // router.get('/status/:refType/:refId', async (req, res) => {
// //   try {
// //     const { refType, refId } = req.params;
// //     const payment = await Payment.findOne({ refType, refId }).sort({ createdAt: -1 });
// //     res.json({ payment });
// //   } catch (err) {
// //     console.error('Status error', err);
// //     res.status(500).json({ message: 'Server error', error: err.message });
// //   }
// // });

// // module.exports = router;
// // routes/paymentRoutes.js
// require('dotenv').config();
// const express = require('express');
// const router = express.Router();
// const Razorpay = require('razorpay');
// const crypto = require('crypto');

// const Payment = require('../models/paymentModel');

// const razorpay = new Razorpay({
//   key_id: process.env.RAZORPAY_KEY_ID,
//   key_secret: process.env.RAZORPAY_KEY_SECRET
// });

// // ---------------- CREATE ORDER ----------------
// router.post('/create-order', async (req, res) => {
//   try {
//     const { amount, currency = 'INR', refId, refType } = req.body;

//     // ✅ Validate input
//     if (!amount || !refId || !refType) {
//       return res.status(400).json({ message: 'Missing required fields: amount, refId, refType' });
//     }

//     // ✅ Convert rupees → paise (Razorpay expects paise)
//     const amountInPaise = Math.round(Number(amount) * 100);

//     console.log('Creating Razorpay order with:', { amountInPaise, currency, refId, refType });

//     // ✅ Create Razorpay order
//     const order = await razorpay.orders.create({
//       amount: amountInPaise,
//       currency,
//       receipt: `rcpt_${Date.now()}`,
//       payment_capture: 1
//     });

//     console.log('Razorpay order created:', order);

//     // ✅ Create pending payment in DB
//     const payment = await Payment.create({
//       refId,
//       refType,
//       amount,
//       currency,
//       razorpayOrderId: order.id,
//       status: 'pending'
//     });

//     res.json({ order, payment, key: process.env.RAZORPAY_KEY_ID });
//   } catch (err) {
//     console.error('Create order error:', err);
//     res.status(500).json({ message: 'Server error', error: err.message });
//   }
// });

// // ---------------- VERIFY PAYMENT ----------------
// router.post('/verify', async (req, res) => {
//   try {
//     const { razorpay_order_id, razorpay_payment_id, razorpay_signature, paymentId } = req.body;
//     if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature || !paymentId) {
//       return res.status(400).json({ message: 'Missing required verification fields' });
//     }

//     const generated_signature = crypto
//       .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
//       .update(razorpay_order_id + '|' + razorpay_payment_id)
//       .digest('hex');

//     if (generated_signature !== razorpay_signature) {
//       return res.status(400).json({ message: 'Invalid signature' });
//     }

//     const payment = await Payment.findByIdAndUpdate(
//       paymentId,
//       {
//         status: 'completed',
//         method: 'UPI',
//         razorpayOrderId: razorpay_order_id,
//         razorpayPaymentId: razorpay_payment_id,
//         razorpaySignature: razorpay_signature,
//         paidAt: new Date()
//       },
//       { new: true }
//     );
//      if (payment.refType === "prescription") {
//   await Prescription.findByIdAndUpdate(payment.refId, { paymentStatus: "completed" });
// }

// res.json({ message: 'Payment verified', payment });
//   } catch (err) {
//     console.error('Verify error:', err);
//     res.status(500).json({ message: 'Server error', error: err.message });
//   }
// });

// // ---------------- CASH PAYMENT ----------------
// router.post('/cash', async (req, res) => {
//   try {
//     const { refId, refType, amount } = req.body;
//     if (!refId || !refType) return res.status(400).json({ message: 'Missing refId/refType' });

//     const payment = await Payment.create({
//       refId,
//       refType,
//       amount: amount || 0,
//       method: 'CASH',
//       status: 'cash',
//       paidAt: new Date()
//     });

//     res.json({ message: 'Marked as cash payment', payment });
//   } catch (err) {
//     console.error('Cash error', err);
//     res.status(500).json({ message: 'Server error', error: err.message });
//   }
// });

// module.exports = router;




require('dotenv').config();
const express = require('express');
const router = express.Router();
const Razorpay = require('razorpay');
const crypto = require('crypto');

const Payment = require('../models/paymentModel');
const Prescription = require('../models/prescriptionModel'); // ✅ import Prescription

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET
});

// ---------------- CREATE ORDER ----------------
router.post('/create-order', async (req, res) => {
  try {
    const { amount, currency = 'INR', refId, refType } = req.body;
    if (!amount || !refId || !refType)
      return res.status(400).json({ message: 'Missing required fields: amount, refId, refType' });

    const amountInPaise = Math.round(Number(amount) * 100);

    const order = await razorpay.orders.create({
      amount: amountInPaise,
      currency,
      receipt: `rcpt_${Date.now()}`,
      payment_capture: 1
    });

    const payment = await Payment.create({
      refId,
      refType,
      amount,
      currency,
      razorpayOrderId: order.id,
      status: 'pending'
    });

    res.json({ order, payment, key: process.env.RAZORPAY_KEY_ID });
  } catch (err) {
    console.error('Create order error:', err);
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// ---------------- VERIFY PAYMENT ----------------
router.post('/verify', async (req, res) => {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature, paymentId } = req.body;
    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature || !paymentId)
      return res.status(400).json({ message: 'Missing required verification fields' });

    const generated_signature = crypto
      .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
      .update(razorpay_order_id + '|' + razorpay_payment_id)
      .digest('hex');

    if (generated_signature !== razorpay_signature)
      return res.status(400).json({ message: 'Invalid signature' });

    const payment = await Payment.findByIdAndUpdate(
      paymentId,
      {
        status: 'completed',
        method: 'UPI',
        razorpayOrderId: razorpay_order_id,
        razorpayPaymentId: razorpay_payment_id,
        razorpaySignature: razorpay_signature,
        paidAt: new Date()
      },
      { new: true }
    );

    // ✅ Update Prescription if payment is for prescription
    if (payment.refType === "prescription") {
      await Prescription.findByIdAndUpdate(payment.refId, { paymentStatus: "completed" });
    }

    res.json({ message: 'Payment verified', payment });
  } catch (err) {
    console.error('Verify error:', err);
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// ---------------- CASH PAYMENT ----------------
router.post('/cash', async (req, res) => {
  try {
    const { refId, refType, amount } = req.body;
    if (!refId || !refType) return res.status(400).json({ message: 'Missing refId/refType' });

    const payment = await Payment.create({
      refId,
      refType,
      amount: amount || 0,
      method: 'CASH',
      status: 'cash',
      paidAt: new Date()
    });

    // ✅ Update Prescription if payment is for prescription
    if (refType === "prescription") {
      await Prescription.findByIdAndUpdate(refId, { paymentStatus: "cash" });
    }

    res.json({ message: 'Marked as cash payment', payment });
  } catch (err) {
    console.error('Cash error', err);
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

module.exports = router;


// require("dotenv").config();
// const express = require("express");
// const router = express.Router();
// const Razorpay = require("razorpay");
// const crypto = require("crypto");
// const Payment = require("../models/paymentModel");
// const Prescription = require("../models/prescriptionModel");

// const razorpay = new Razorpay({
//   key_id: process.env.RAZORPAY_KEY_ID,
//   key_secret: process.env.RAZORPAY_KEY_SECRET,
// });

// // ---------------- CREATE ORDER ----------------
// router.post("/create-order", async (req, res) => {
//   try {
//     const { amount, currency = "INR", refId, refType } = req.body;
//     if (!amount || !refId || !refType)
//       return res.status(400).json({ message: "Missing required fields" });

//     const amountInPaise = Math.round(Number(amount) * 100);

//     const order = await razorpay.orders.create({
//       amount: amountInPaise,
//       currency,
//       receipt: `rcpt_${Date.now()}`,
//       payment_capture: 1,
//     });

//     const payment = await Payment.create({
//       refId,
//       refType,
//       amount,
//       currency,
//       razorpayOrderId: order.id,
//       status: "pending",
//     });

//     res.json({ order, payment, key: process.env.RAZORPAY_KEY_ID });
//   } catch (err) {
//     console.error("Create order error:", err);
//     res.status(500).json({ message: "Server error", error: err.message });
//   }
// });

// // ---------------- VERIFY PAYMENT ----------------
// router.post("/verify", async (req, res) => {
//   try {
//     const { razorpay_order_id, razorpay_payment_id, razorpay_signature, paymentId } = req.body;
//     if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature || !paymentId)
//       return res.status(400).json({ message: "Missing required verification fields" });

//     const generated_signature = crypto
//       .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
//       .update(razorpay_order_id + "|" + razorpay_payment_id)
//       .digest("hex");

//     if (generated_signature !== razorpay_signature)
//       return res.status(400).json({ message: "Invalid signature" });

//     const payment = await Payment.findByIdAndUpdate(
//       paymentId,
//       {
//         status: "completed",
//         method: "UPI",
//         razorpayOrderId: razorpay_order_id,
//         razorpayPaymentId: razorpay_payment_id,
//         razorpaySignature: razorpay_signature,
//         paidAt: new Date(),
//       },
//       { new: true }
//     );

//     if (payment.refType === "prescription") {
//       await Prescription.findByIdAndUpdate(payment.refId, { paymentStatus: "completed" });
//     }

//     res.json({ message: "Payment verified", payment });
//   } catch (err) {
//     console.error("Verify error:", err);
//     res.status(500).json({ message: "Server error", error: err.message });
//   }
// });

// // ---------------- CASH PAYMENT ----------------
// router.post("/cash", async (req, res) => {
//   try {
//     const { refId, refType, amount } = req.body;
//     if (!refId || !refType) return res.status(400).json({ message: "Missing refId/refType" });

//     const payment = await Payment.create({
//       refId,
//       refType,
//       amount: amount || 0,
//       method: "CASH",
//       status: "cash",
//       paidAt: new Date(),
//     });

//     if (refType === "prescription") {
//       await Prescription.findByIdAndUpdate(refId, { paymentStatus: "cash" });
//     }

//     res.json({ message: "Marked as cash payment", payment });
//   } catch (err) {
//     console.error("Cash error", err);
//     res.status(500).json({ message: "Server error", error: err.message });
//   }
// });

// module.exports = router;
