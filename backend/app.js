





require("dotenv").config();
const express = require("express");
const cors = require("cors");
const session = require("express-session");
const connectDB = require("./connection");
const bodyParser = require("body-parser");

const adminRoutes = require("./routes/adminRoutes");
const patientRoutes = require('./routes/patientRoutes');
const doctorRoutes = require('./routes/doctorRoutes');
const appointmentRoutes = require('./routes/appointmentRoutes');
const prescriptionRoutes = require('./routes/prescriptionRoutes');
const captchaRoutes = require("./routes/captcha");// captcha
const medicineRoutes = require('./routes/medicineRoutes')
const labTestRoutes= require('./routes/labTestRoutes')
const paymentRoutes = require('./routes/paymentRoutes')

const app = express();

// Middleware
app.use(cors({ origin: "http://localhost:5173", credentials: true }));
app.use(bodyParser.json());


// Session setup
app.use(
  session({
    secret: "medsync-secret-2025!",   // 🔑 change this to a strong secret
    resave: false,
    saveUninitialized: true,
    cookie: { secure: false } // set secure: true if using https
  })
);

// Connect to MongoDB
connectDB();

// Routes
app.use("/api", captchaRoutes);
app.use("/admin", adminRoutes);
app.use("/patients", patientRoutes);
app.use("/doctors", doctorRoutes);
app.use("/appointments", appointmentRoutes);
app.use("/prescriptions", prescriptionRoutes);
app.use('/api/medicines',medicineRoutes)
app.use('/api/labtests', labTestRoutes)
app.use('/api/payments',paymentRoutes)

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
