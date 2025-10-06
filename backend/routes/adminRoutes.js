// const express = require("express");
// const router = express.Router();
// const Admin = require("../models/adminModel");
// const Doctor = require("../models/doctorModel");
// const Receptionist = require("../models/receptionistModel");
// const jwt = require("jsonwebtoken");

// // Admin login
// router.post("/login", async (req, res) => {
//     const { email, password } = req.body;


//   //Basic validaton

//   if(!email || !password){
//     return res.status(400).json({message:"Please enter all fields"})
//   }


//   //Email format validation
//    const emailRegex=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;
//    if(!emailRegex.test(email)) {
//     return res.status(400).json({message:"Please enter a valid Email"})
//    } 
//   if(password.length<6){
//    return res.status(400).json({message:"Password must be at least 6 characters"})
//   }

   
//    try{

//     let user = await Admin.findOne({email});
//     let role="Admin";

//     if (!user){
//         user = await Doctor .findOne({email});
//         role="Doctor";
//     }
//     if(!user){
//         user =await Receptionist.findOne({email});
//         role="Receptionist";
//     }
//     if(!user) return res.status(400).json({message:"User not found with this email"})
    

//     if (password !== user.password) return res.status(400).json({ message: "Invalid credentials" });

//     const token = jwt.sign({ id: user._id,role }, "your_jwt_secret", { expiresIn: "1d" });
//     res.json({ token ,role,userId:user._id });
// } catch(err){
//   res.status(500).json({message:"servor error"})
// };
// })
 

// // Middleware to verify admin token
// function auth(req, res, next) {
//     const token = req.header("Authorization");
//     if (!token) return res.status(401).json({ message: "No token, authorization denied" });
//     try {
//         const decoded = jwt.verify(token, "your_jwt_secret");
//         req.admin = decoded;
//         next();
//     } catch (err) {
//         res.status(400).json({ message: "Token is not valid" });
//     }
// }


// // Add staff (Doctor, Receptionist, Admin) - only by logged-in admin
// router.post("/add-staff", auth, async (req, res) => {
//     const { name, gender, dob, role, specialization, email, phone, address, password, confirmPassword} = req.body;

//   //Basic validation
//   if(!name || !gender || !dob || !role || !email || !phone || !address || !password || !confirmPassword){
//     return res.status(400).json({message:"please enter all fields"})
//   }

//   //email format validation 
//   const emailRegex=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;
//   if(!emailRegex.test(email)){
//     return res.status(400).json({message:"please enter a valida email"})
//   }

// //Phone validation
// const phoneRegex=/^\d{10}$/;
// if(!phoneRegex.test(phone)){
//   return res.status(400).json({message:"please enter a valid phone mumber"})
// }

// //password validation
// if(password.length<6){
//   return res.status(400).json({message:"Password must be at least 6 characters"})
// }
// if(password !== confirmPassword){
//   return res.status(400).json({message:"password do not match"})
// }

// //age validation
// const dobDate =new Date(dob);
// const ageDiff = Date.now() - dobDate.getTime();
// const age = new Date(ageDiff).getUTCFullYear() - 1970;
//   if (age < 25) {
//     return res.status(400).json({ message: "Staff age must be at least 25 years" });
//   }



//     try {
//         let staff;
//         if (role === "Doctor") {
//             staff = new Doctor({ name, gender, dob, specialization, email, phone, address, password });
//         } else if (role === "Receptionist") {
//             staff = new Receptionist({ name, gender, dob, email, phone, address, password });
//         } else if (role === "Admin") {
//             staff = new Admin({ name, gender, dob, email, phone, address, password });
//         } else {
//             return res.status(400).json({ message: "Invalid role" });
//         }
//         await staff.save();
//         res.json({ message: `${role} added successfully` });
//     } catch (err) {
//         res.status(400).json({ message: err.message });
//     }
// });


// router.get("/staff",auth, async(req,res)=>{
//     try{
//         const doctors=await Doctor.find({});
//         const receptionists=await Receptionist.find({});
//         const admins=await Admin.find({});
//         const staff=[
//             ...doctors.map(doc=>({...doc._doc,role:"Doctor"})),
//             ...receptionists.map(rec=>({...rec._doc,role:"Receptionist"})),
//             ...admins.map(adm=>({...adm._doc,role:"Admin"}))
//         ]
//          res.json(staff);
//     }  
//     catch(err){
//         res.status(400).json({message:err.message})
//     }

// })



// router.put("/update-staff/:id", auth, async (req, res) => {

//     // Destructure fields from req.body
//     const { name, gender, dob, role, specialization, email, phone, address, password, confirmPassword } = req.body;

//     // Basic validation
//     if(!name || !gender || !dob || !role || !email || !phone || !address || !password || !confirmPassword){
//       return res.status(400).json({message:"please enter all fields"})
//     }

//     // email format validation 
//     const emailRegex=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;
//     if(!emailRegex.test(email)){
//       return res.status(400).json({message:"please enter a valid email"})
//     }

//     // Phone validation
//     const phoneRegex=/^\d{10}$/;
//     if(!phoneRegex.test(phone)){
//       return res.status(400).json({message:"please enter a valid phone number"})
//     }

//     // password validation
//     if(password.length<6){
//       return res.status(400).json({message:"Password must be at least 6 characters"})
//     }
//     if(password !== confirmPassword){
//       return res.status(400).json({message:"password do not match"})
//     }

//     // age validation
//     const dobDate =new Date(dob);
//     const ageDiff = Date.now() - dobDate.getTime();
//     const age = new Date(ageDiff).getUTCFullYear() - 1970;
//     if (age < 25) {
//       return res.status(400).json({ message: "Staff age must be at least 25 years" });
//     }





//   try {
//     let staff =
//       (await Doctor.findById(req.params.id)) ||
//       (await Receptionist.findById(req.params.id)) ||
//       (await Admin.findById(req.params.id));

//     if (!staff) return res.status(404).json({ message: "Staff not found" });

//     const updated = await staff.constructor.findByIdAndUpdate(
//       req.params.id,
//       req.body,
//       { new: true }
//     );

//     res.json(updated);
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// });



// router.delete("/delete-staff/:id", auth, async (req, res) => {
//   const { id } = req.params;
//   try {
//     let staff = await Doctor.findById(id);
//     if (staff) {
//       await Doctor.findByIdAndDelete(id);
//       return res.json({ message: "Doctor Deleted Successfully" });
//     }

//     staff = await Receptionist.findById(id);
//     if (staff) {
//       await Receptionist.findByIdAndDelete(id);
//       return res.json({ message: "Receptionist Deleted Successfully" });
//     }

//     return res.status(404).json({ message: "Staff not found" });
//   } catch (err) {
//     console.error(err);
//     return res.status(500).json({ message: "Server error" });
//   }
// });

// module.exports = router;


// const express = require("express");
// const router = express.Router();
// const Admin = require("../models/adminModel");
// const Doctor = require("../models/doctorModel");
// const Receptionist = require("../models/receptionistModel");
// const jwt = require("jsonwebtoken");
// const bcrypt = require("bcryptjs");

// // --------------------- Admin Login ---------------------
// router.post("/login", async (req, res) => {
//   const { email, password } = req.body;

//   // Basic validation
//   if (!email || !password) return res.status(400).json({ message: "Please enter all fields" });

//   // Email format validation
//   const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
//   if (!emailRegex.test(email)) return res.status(400).json({ message: "Please enter a valid Email" });

//   if (password.length < 6) return res.status(400).json({ message: "Password must be at least 6 characters" });

//   try {
//     let user = await Admin.findOne({ email });
//     let role = "Admin";

//     if (!user) {
//       user = await Doctor.findOne({ email });
//       role = "Doctor";
//     }
//     if (!user) {
//       user = await Receptionist.findOne({ email });
//       role = "Receptionist";
//     }
//     if (!user) return res.status(400).json({ message: "User not found with this email" });

//     const isMatch = await bcrypt.compare(password, user.password);
//     if (!isMatch) return res.status(400).json({ message: "Invalid credentials" });

//     const token = jwt.sign({ id: user._id, role }, "your_jwt_secret", { expiresIn: "1d" });
//     res.json({ token, role, userId: user._id });
//   } catch (err) {
//     res.status(500).json({ message: "Server error" });
//   }
// });

// // --------------------- Auth Middleware ---------------------
// function auth(req, res, next) {
//   const token = req.header("Authorization");
//   if (!token) return res.status(401).json({ message: "No token, authorization denied" });

//   try {
//     const decoded = jwt.verify(token, "your_jwt_secret");
//     req.admin = decoded;
//     next();
//   } catch (err) {
//     res.status(400).json({ message: "Token is not valid" });
//   }
// }

// // --------------------- Add Staff ---------------------
// router.post("/add-staff", auth, async (req, res) => {
//   const { name, gender, dob, role, specialization, email, phone, address, password, confirmPassword } = req.body;

//   // Basic validation
//   if (!name || !gender || !dob || !role || !email || !phone || !address || !password || !confirmPassword) {
//     return res.status(400).json({ message: "Please enter all fields" });
//   }

//   // Email validation
//   const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
//   if (!emailRegex.test(email)) return res.status(400).json({ message: "Please enter a valid email" });

//   // Phone validation
//   const phoneRegex = /^\d{10}$/;
//   if (!phoneRegex.test(phone)) return res.status(400).json({ message: "Please enter a valid phone number" });

//   // Password validation
//   if (password.length < 6) return res.status(400).json({ message: "Password must be at least 6 characters" });
//   if (password !== confirmPassword) return res.status(400).json({ message: "Passwords do not match" });

//   // Age validation
//   const dobDate = new Date(dob);
//   const ageDiff = Date.now() - dobDate.getTime();
//   const age = new Date(ageDiff).getUTCFullYear() - 1970;
//   if (age < 25) return res.status(400).json({ message: "Staff age must be at least 25 years" });

//   try {
//     const hashedPassword = await bcrypt.hash(password, 10);

//     let staff;
//     if (role === "Doctor") {
//       staff = new Doctor({
//         name, gender, dob, specialization, email, phone, address,
//         password: hashedPassword,
//         plainPassword: password
//       });
//     } else if (role === "Receptionist") {
//       staff = new Receptionist({
//         name, gender, dob, email, phone, address,
//         password: hashedPassword,
//         plainPassword: password
//       });
//     } else if (role === "Admin") {
//       staff = new Admin({
//         name, gender, dob, email, phone, address,
//         password: hashedPassword,
//         plainPassword: password
//       });
//     } else {
//       return res.status(400).json({ message: "Invalid role" });
//     }

//     await staff.save();
//     res.json({ message: `${role} added successfully` });
//   } catch (err) {
//     res.status(400).json({ message: err.message });
//   }
// });

// // --------------------- Get Staff List ---------------------
// router.get("/staff", auth, async (req, res) => {
//   try {
//     const doctors = await Doctor.find({});
//     const receptionists = await Receptionist.find({});
//     const admins = await Admin.find({});

//     const staff = [
//       ...doctors.map(doc => ({ ...doc._doc, role: "Doctor" })),
//       ...receptionists.map(rec => ({ ...rec._doc, role: "Receptionist" })),
//       ...admins.map(adm => ({ ...adm._doc, role: "Admin" }))
//     ];

//     res.json(staff);
//   } catch (err) {
//     res.status(400).json({ message: err.message });
//   }
// });

// // --------------------- Update Staff ---------------------
// router.put("/update-staff/:id", auth, async (req, res) => {
//   const { name, gender, dob, role, specialization, email, phone, address, password, confirmPassword } = req.body;

//   // Basic validation
//   if (!name || !gender || !dob || !role || !email || !phone || !address || !password || !confirmPassword) {
//     return res.status(400).json({ message: "Please enter all fields" });
//   }

//   // Email validation
//   const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
//   if (!emailRegex.test(email)) return res.status(400).json({ message: "Please enter a valid email" });

//   // Phone validation
//   const phoneRegex = /^\d{10}$/;
//   if (!phoneRegex.test(phone)) return res.status(400).json({ message: "Please enter a valid phone number" });

//   // Password validation
//   if (password.length < 6) return res.status(400).json({ message: "Password must be at least 6 characters" });
//   if (password !== confirmPassword) return res.status(400).json({ message: "Passwords do not match" });

//   // Age validation
//   const dobDate = new Date(dob);
//   const ageDiff = Date.now() - dobDate.getTime();
//   const age = new Date(ageDiff).getUTCFullYear() - 1970;
//   if (age < 25) return res.status(400).json({ message: "Staff age must be at least 25 years" });

//   try {
//     let staff =
//       (await Doctor.findById(req.params.id)) ||
//       (await Receptionist.findById(req.params.id)) ||
//       (await Admin.findById(req.params.id));

//     if (!staff) return res.status(404).json({ message: "Staff not found" });

//     const hashedPassword = await bcrypt.hash(password, 10);
//     req.body.password = hashedPassword;
//     req.body.plainPassword = password;

//     const updated = await staff.constructor.findByIdAndUpdate(req.params.id, req.body, { new: true });
//     res.json(updated);
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// });

// // --------------------- Delete Staff ---------------------
// router.delete("/delete-staff/:id", auth, async (req, res) => {
//   const { id } = req.params;
//   try {
//     let staff = await Doctor.findById(id);
//     if (staff) { await Doctor.findByIdAndDelete(id); return res.json({ message: "Doctor deleted successfully" }); }

//     staff = await Receptionist.findById(id);
//     if (staff) { await Receptionist.findByIdAndDelete(id); return res.json({ message: "Receptionist deleted successfully" }); }

//     staff = await Admin.findById(id);
//     if (staff) { await Admin.findByIdAndDelete(id); return res.json({ message: "Admin deleted successfully" }); }

//     return res.status(404).json({ message: "Staff not found" });
//   } catch (err) {
//     res.status(500).json({ message: "Server error" });
//   }
// });

// module.exports = router;

  

const express = require("express");
const router = express.Router();
const Admin = require("../models/adminModel");
const Doctor = require("../models/doctorModel");
const Receptionist = require("../models/receptionistModel");
const Pharmacist = require('../models/pharmacistModel')
const Labtechnician = require('../models/labtechnicianModel')
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const sendStaffEmail = require('../utils/sendEmail')

// Middleware to verify token
function auth(req, res, next) {
  const token = req.header("Authorization");
  if (!token) return res.status(401).json({ message: "No token, authorization denied" });
  try {
    const decoded = jwt.verify(token, "your_jwt_secret");
    req.user = decoded;
    next();
  } catch (err) {
    res.status(400).json({ message: "Token is not valid" });
  }
}










// Admin / Staff Login
router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password)
    return res.status(400).json({ message: "Please enter all fields" });

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) return res.status(400).json({ message: "Please enter a valid Email" });
  if (password.length < 6) return res.status(400).json({ message: "Password must be at least 6 characters" });

  try {
    let user = await Admin.findOne({ email });
    let role = "Admin";

    if (!user) {
      user = await Doctor.findOne({ email });
      role = "Doctor";
    }
    if (!user) {
      user = await Receptionist.findOne({ email });
      role = "Receptionist";
    }
    if (!user) {
      user = await Pharmacist.findOne({ email });
      role = "Pharmacist";
    }
    if (!user) {
      user = await Labtechnician.findOne({ email });
      role = "Labtechnician";
    }
    
    if (!user) return res.status(400).json({ message: "User not found with this email" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: "Invalid credentials" });

    const token = jwt.sign({ id: user._id, role }, "your_jwt_secret", { expiresIn: "1d" });
    res.json({ token, role, userId: user._id });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// Add staff (Admin only)
router.post("/add-staff", auth, async (req, res) => {
  const { name, gender, dob, role, specialization, email, phone, address, password, confirmPassword } = req.body;

  // Basic validation
  if (!name || !gender || !dob || !role || !email || !phone || !address || !password || !confirmPassword) {
    return res.status(400).json({ message: "Please enter all fields" });
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) return res.status(400).json({ message: "Please enter a valid email" });

  const phoneRegex = /^\d{10}$/;
  if (!phoneRegex.test(phone)) return res.status(400).json({ message: "Please enter a valid phone number" });

  if (password.length < 6) return res.status(400).json({ message: "Password must be at least 6 characters" });
  if (password !== confirmPassword) return res.status(400).json({ message: "Passwords do not match" });

  const dobDate = new Date(dob);
  const ageDiff = Date.now() - dobDate.getTime();
  const age = new Date(ageDiff).getUTCFullYear() - 1970;
  if (age < 25) return res.status(400).json({ message: "Staff age must be at least 25 years" });

  try {
    const hashedPassword = await bcrypt.hash(password, 10);
    let staff;
    if (role === "Doctor") {
      staff = new Doctor({ name, gender, dob, specialization, email, phone, address, password: hashedPassword , plainPassword:password});
    } else if (role === "Receptionist") {
      staff = new Receptionist({ name, gender, dob, email, phone, address, password: hashedPassword,plainPassword: password,});
    } else if (role === "Admin") {
      staff = new Admin({ name, gender, dob, email, phone, address, password: hashedPassword, plainPassword: password });
    } else if (role === "Pharmacist") {
      staff = new Pharmacist({ name, gender, dob, email, phone, address, password: hashedPassword,plainPassword: password,});
    }else if (role === "Labtechnician") {
      staff = new Labtechnician({ name, gender, dob, email, phone, address, password: hashedPassword,plainPassword: password,});
    }else {
      return res.status(400).json({ message: "Invalid role" });
    }
    await staff.save();
    
   // ✅ Send email after saving staff
    await sendStaffEmail(email, name, email, phone);

    res.json({ message: `${role} added successfully and email sent` });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Get all staff
router.get("/staff", auth, async (req, res) => {
  try {
    const doctors = await Doctor.find({});
    const receptionists = await Receptionist.find({});
    const admins = await Admin.find({});
    const pharmacists = await Pharmacist.find({});
    const labtechnicians = await Labtechnician.find({});

    const staff = [
      ...doctors.map((doc) => ({ ...doc._doc, role: "Doctor" })),
      ...receptionists.map((rec) => ({ ...rec._doc, role: "Receptionist" })),
      ...admins.map((adm) => ({ ...adm._doc, role: "Admin" })),
      ...pharmacists.map((pha)=>({...pha._doc, role:"Pharmacist"})),
      ...labtechnicians.map((lab)=>({...lab._doc,role:"Labtechnician"}))
    
    ];

    res.json(staff);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Update staff
router.put("/update-staff/:id", auth, async (req, res) => {
  const { name, gender, dob, role, specialization, email, phone, address, password, confirmPassword } = req.body;

  if (!name || !gender || !dob || !role || !email || !phone || !address || !password || !confirmPassword) {
    return res.status(400).json({ message: "Please enter all fields" });
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) return res.status(400).json({ message: "Please enter a valid email" });

  const phoneRegex = /^\d{10}$/;
  if (!phoneRegex.test(phone)) return res.status(400).json({ message: "Please enter a valid phone number" });

  if (password.length < 6) return res.status(400).json({ message: "Password must be at least 6 characters" });
  if (password !== confirmPassword) return res.status(400).json({ message: "Passwords do not match" });

  const dobDate = new Date(dob);
  const ageDiff = Date.now() - dobDate.getTime();
  const age = new Date(ageDiff).getUTCFullYear() - 1970;
  if (age < 25) return res.status(400).json({ message: "Staff age must be at least 25 years" });

  try {
    let staff = (await Doctor.findById(req.params.id)) ||
                (await Receptionist.findById(req.params.id)) ||
                (await Admin.findById(req.params.id))||
                (await Pharmacist.findById(req.params.id))||
                (await Labtechnician.findById(req.params.id))


    if (!staff) return res.status(404).json({ message: "Staff not found" });

    const hashedPassword = await bcrypt.hash(password, 10);
    const updated = await staff.constructor.findByIdAndUpdate(
      req.params.id,
      { ...req.body, password: hashedPassword },
      { new: true }
    );

    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Delete staff
router.delete("/delete-staff/:id", auth, async (req, res) => {
  const { id } = req.params;
  try {
    let staff = await Doctor.findById(id);
    if (staff) {
      await Doctor.findByIdAndDelete(id);
      return res.json({ message: "Doctor deleted successfully" });
    }

    staff = await Receptionist.findById(id);
    if (staff) {
      await Receptionist.findByIdAndDelete(id);
      return res.json({ message: "Receptionist deleted successfully" });
    }
    staff = await Pharmacist.findById(id);
    if (staff) {
      await Pharmacist.findByIdAndDelete(id);
      return res.json({ message: "Pharmacist deleted successfully" });
    }
    staff = await Labtechnician.findById(id);
    if (staff) {
      await Labtechnician.findByIdAndDelete(id);
      return res.json({ message: "Labtechnician deleted successfully" });
    }

    staff = await Admin.findById(id);
    if (staff) {
      await Admin.findByIdAndDelete(id);
      return res.json({ message: "Admin deleted successfully" });
    }

    return res.status(404).json({ message: "Staff not found" });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
