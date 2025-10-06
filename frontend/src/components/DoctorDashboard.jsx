import React, { useState, useEffect } from "react";
import axios from "axios";
import {
  Container,
  Typography,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Box,
  MenuItem,
  Select,
  InputLabel,
  FormControl,
  Chip,
} from "@mui/material";
import { Cancel } from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import Footer from "./Footer";

const DoctorDashboard = () => {
  const navigate = useNavigate();
  const doctorId = localStorage.getItem("doctorId");

  const [appointments, setAppointments] = useState([]);
  const [selectedAppointment, setSelectedAppointment] = useState(null);

  const [prescription, setPrescription] = useState({
    symptoms: "",
    diagnosis: "",
    medicines: [],
    labTests: [],
  });

  const [allMedicines, setAllMedicines] = useState([]);
  const [labTests, setLabTests] = useState([]);

  
  const [selectedMedicineId, setSelectedMedicineId] = useState("");
  const [selectedLabTestId, setSelectedLabTestId] = useState("");

  // Fetch appointments
  useEffect(() => {
    const fetchAppointments = async () => {
      try {
        const res = await axios.get(
          `http://localhost:5000/appointments/doctor/${doctorId}`
        );
        setAppointments(res.data);
      } catch (err) {
        console.error("Error fetching appointments:", err);
      }
    };
    if (doctorId) fetchAppointments();
  }, [doctorId]);

  //  Fetch medicines & lab tests when popup opens
  useEffect(() => {
    if (selectedAppointment) {
      axios
        .get("http://localhost:5000/api/medicines/all")
        .then((res) => setAllMedicines(res.data))
        .catch((err) => console.error(err));

      axios
        .get("http://localhost:5000/api/labtests")
        .then((res) => setLabTests(res.data))
        .catch((err) => console.error(err));
    }
  }, [selectedAppointment]);

  const calculateAge = (dob) => {
    if (!dob) return "";
    const birthDate = new Date(dob);
    const ageDifMs = Date.now() - birthDate.getTime();
    const ageDate = new Date(ageDifMs);
    return Math.abs(ageDate.getUTCFullYear() - 1970);
  };

  const handleConsult = (appointment) => {
    setSelectedAppointment(appointment);
    setPrescription({
      symptoms: "",
      diagnosis: "",
      medicines: [],
      labTests: [],
    });
    setSelectedMedicineId("");
    setSelectedLabTestId("");
  };

  //  Add medicine without duplicates
  const handleAddMedicine = (medicine) => {
    if (!prescription.medicines.some((m) => m._id === medicine._id)) {
      setPrescription((prev) => ({
        ...prev,
        medicines: [...prev.medicines, { ...medicine, quantity: 1 }],
      }));
    }
    setSelectedMedicineId(""); // reset dropdown after selection
  };

  //  Remove medicine
  const handleRemoveMedicine = (id) => {
    setPrescription((prev) => ({
      ...prev,
      medicines: prev.medicines.filter((m) => m._id !== id),
    }));
  };

  // Add lab test without duplicates
  const handleAddLabTest = (test) => {
    if (!prescription.labTests.some((t) => t._id === test._id)) {
      setPrescription((prev) => ({
        ...prev,
        labTests: [...prev.labTests, test],
      }));
    }
    setSelectedLabTestId(""); // reset dropdown after selection
  };

  //  Remove lab test
  const handleRemoveLabTest = (id) => {
    setPrescription((prev) => ({
      ...prev,
      labTests: prev.labTests.filter((t) => t._id !== id),
    }));
  };

  // // ✅ Save prescription (no billing here)
  // const handlePrescriptionSubmit = async (e) => {
  //   e.preventDefault();
  //   try {
  //     await axios.post("http://localhost:5000/prescriptions", {
  //       appointmentId: selectedAppointment._id,
  //       patientId: selectedAppointment.patientId._id,
  //       doctorId,
  //       symptoms: prescription.symptoms,
  //       diagnosis: prescription.diagnosis,
  //       medicines: prescription.medicines,
  //       labTests: prescription.labTests,
  //     });
  //     alert("✅ Prescription saved!");
  //     setSelectedAppointment(null);
  //   } catch (err) {
  //     console.error("Error saving prescription:", err);
  //     alert("❌ Failed to save prescription");
  //   }
  // };


//   const handlePrescriptionSubmit = async (e) => {
//   e.preventDefault();

//   if (!selectedAppointment) return;

//   try {
//     // Map medicines to match backend schema
//     const mappedMedicines = prescription.medicines.map((m) => ({
//       medicineId: m._id,
//       name: m.name,
//       quantity: m.quantity || 1,
//       price: m.price,
//       amount: (m.quantity || 1) * m.price,
//     }));

//     // Map lab tests to match backend schema
//     const mappedLabTests = prescription.labTests.map((t) => ({
//       labTestId: t._id,
//       testName: t.testName,
//       price: t.price,
//     }));

//     // Send to backend
//     await axios.post("http://localhost:5000/prescriptions", {
//       appointmentId: selectedAppointment._id,
//       patientId: selectedAppointment.patientId._id,
//       doctorId,
//       symptoms: prescription.symptoms,
//       diagnosis: prescription.diagnosis,
//       medicines: mappedMedicines,
//       labTests: mappedLabTests,
//       otherMedicines: prescription.otherMedicines || "",
//       otherLabtests:prescription.otherLabtests||"",
//       totalAmount: 0, // will be calculated later by pharmacist/lab
//     });

//     alert("✅ Prescription saved!");
//     setSelectedAppointment(null); // close dialog
//     setPrescription({
//       symptoms: "",
//       diagnosis: "",
//       medicines: [],
//       labTests: [],
//       otherMedicines: "",
//     });
//   } catch (err) {
//     console.error("Error saving prescription:", err);
//     alert("❌ Failed to save prescription");
//   }
// };

const handlePrescriptionSubmit = async (e) => {
  e.preventDefault();

  if (!selectedAppointment) return;

  try {
    // ✅ Filter pharmacy medicines with valid _id
    const mappedMedicines = prescription.medicines
      .filter((m) => m._id) // ignore manually typed medicines
      .map((m) => ({
        medicineId: m._id,
        name: m.name,
        quantity: m.quantity || 1,
        price: m.price,
        amount: (m.quantity || 1) * m.price,
      }));

    // ✅ Map lab tests
    const mappedLabTests = Array.isArray(prescription.labTests)
      ? prescription.labTests.map((t) => ({
          labTestId: t._id,
          testName: t.testName,
          price: t.price,
        }))
      : [];

    // Prepare payload
    const payload = {
      appointmentId: selectedAppointment._id,
      patientId: selectedAppointment.patientId._id,
      doctorId,
      symptoms: prescription.symptoms,
      diagnosis: prescription.diagnosis,
      medicines: mappedMedicines,
      labTests: mappedLabTests,
      otherMedicines: prescription.otherMedicines || "",
      otherLabtests: prescription.otherLabtests || "",
      totalAmount: 0, // will be calculated later
    };

    // ✅ Send to backend
    await axios.post("http://localhost:5000/prescriptions", payload);

    alert("✅ Prescription saved!");
    
    // Reset form
    setSelectedAppointment(null);
    setPrescription({
      symptoms: "",
      diagnosis: "",
      medicines: [],
      labTests: [],
      otherMedicines: "",
      otherLabtests: "",
    });
  } catch (err) {
    console.error("Error saving prescription:", err);
    alert("❌ Failed to save prescription: " + (err.response?.data?.message || ""));
  }
};

  return (
    <Box sx={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
      <Container maxWidth="lg" sx={{ mt: 5, mb: 3, flexGrow: 1 }}>
        <Typography variant="h4" gutterBottom fontWeight="bold" color="primary">
          Doctor Dashboard
        </Typography>

        <Button
          variant="contained"
          color="primary"
          sx={{ mb: 2, marginLeft: "85%" }}
          onClick={() => navigate("/history")}
        >
          View History
        </Button>

        {/* Appointment Table */}
        <TableContainer component={Paper} elevation={3} sx={{ mt: 2 }}>
          <Table>
            <TableHead>
              <TableRow sx={{ backgroundColor: "#f0f4f7" }}>
                <TableCell><b>Reg ID</b></TableCell>
                <TableCell><b>Name</b></TableCell>
                <TableCell><b>Age</b></TableCell>
                <TableCell><b>Date</b></TableCell>
                <TableCell><b>Time</b></TableCell>
                <TableCell align="center"><b>Action</b></TableCell>
              </TableRow>
            </TableHead>
            {/* <TableBody>
              {appointments.length > 0 ? (
                appointments.map((app) => (
                  <TableRow key={app._id} hover>
                    <TableCell>{app.patientId?.regId}</TableCell>
                    <TableCell>{app.patientId?.name}</TableCell>
                    <TableCell>{calculateAge(app.patientId?.dob)}</TableCell>
                    <TableCell>
                      {new Date(app.appointmentDate).toLocaleDateString()}
                    </TableCell>
                    <TableCell>{app.appointmentTime}</TableCell>
                    <TableCell align="center">
                      <Button
                        variant="contained"
                        color="success"
                        onClick={() => handleConsult(app)}
                      >
                        Consult
                      </Button>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={6} align="center">
                    No patients booked yet.
                  </TableCell>
                </TableRow>
              )}
            </TableBody> */}
            <TableBody>
                        {appointments.length > 0 ? (
                          appointments.map((app) => {
                            const isConsulted = app.consulted; // ✅ check consulted
                            return (
                              <TableRow
                                key={app._id}
                                hover={!isConsulted} // disable hover for consulted
                                sx={{
                                  opacity: isConsulted ? 0.5 : 1, // fade
                                  pointerEvents: isConsulted ? "none" : "auto", // unclickable
                                }}
                              >
                                <TableCell>{app.patientId?.regId}</TableCell>
                                <TableCell>{app.patientId?.name}</TableCell>
                                <TableCell>{calculateAge(app.patientId?.dob)}</TableCell>
                                <TableCell>{new Date(app.appointmentDate).toLocaleDateString()}</TableCell>
                                <TableCell>{app.appointmentTime}</TableCell>
                                <TableCell align="center">
                                  <Button
                                    variant="contained"
                                    color="success"
                                    disabled={isConsulted} // disable button
                                    onClick={() => handleConsult(app)}
                                  >
                                    Consult
                                  </Button>
                                </TableCell>
                              </TableRow>
                            );
                          })
                        ) : (
                          <TableRow>
                            <TableCell colSpan={6} align="center">
                              No patients booked yet.
                            </TableCell>
                          </TableRow>
                        )}
                      </TableBody>

          </Table>
        </TableContainer>

        {/* Consultation Form Popup */}
        {selectedAppointment && (
          <Dialog
            open={Boolean(selectedAppointment)}
            onClose={() => setSelectedAppointment(null)}
            fullWidth
            maxWidth="sm"
          >
            <DialogTitle>Consultation Form</DialogTitle>
            <DialogContent dividers>
              <Typography variant="subtitle1" gutterBottom>
                <b>Name:</b> {selectedAppointment.patientId?.name}
              </Typography>
              <Typography variant="subtitle1" gutterBottom>
                <b>Reg ID:</b> {selectedAppointment.patientId?.regId}
              </Typography>
              <Typography variant="subtitle1" gutterBottom>
                <b>Age:</b> {calculateAge(selectedAppointment.patientId?.dob)}
              </Typography>

              <Box component="form" onSubmit={handlePrescriptionSubmit} sx={{ mt: 2 }}>
                <TextField
                  label="Symptoms"
                  fullWidth
                  multiline
                  rows={2}
                  margin="normal"
                  value={prescription.symptoms}
                  onChange={(e) =>
                    setPrescription({ ...prescription, symptoms: e.target.value })
                  }
                  required
                />
                <TextField
                  label="Diagnosis"
                  fullWidth
                  multiline
                  rows={2}
                  margin="normal"
                  value={prescription.diagnosis}
                  onChange={(e) =>
                    setPrescription({ ...prescription, diagnosis: e.target.value })
                  }
                  required
                />

                {/* ✅ Medicine selection */}
                <FormControl fullWidth margin="normal">
                  <InputLabel>Select Medicine</InputLabel>
                  <Select
                    value={selectedMedicineId}
                    onChange={(e) => {
                      setSelectedMedicineId(e.target.value);
                      const medicine = allMedicines.find((m) => m._id === e.target.value);
                      if (medicine) handleAddMedicine(medicine);
                    }}
                  >
                    <MenuItem value="">
                      <em>None</em>
                    </MenuItem>
                    {allMedicines.map((m) => (
                      <MenuItem key={m._id} value={m._id}>
                        {m.name} (₹{m.price})
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>

                {/* Show selected medicines with remove option */}
                <Box sx={{ mt: 1, display: "flex", flexWrap: "wrap", gap: 1 }}>
                  {prescription.medicines.map((m) => (
                    <Chip
                      key={m._id}
                      label={`${m.name}`}
                      onDelete={() => handleRemoveMedicine(m._id)}
                      deleteIcon={<Cancel />}
                      color="primary"
                      variant="outlined"
                    />
                  ))}
                </Box>
                <TextField
                        label="Other Medicines (Not available in Pharmacy)"
                        fullWidth
                        multiline
                        rows={1}
                        margin="normal"
                        value={prescription.otherMedicines}
                        onChange={(e) =>
                          setPrescription({ ...prescription, otherMedicines: e.target.value })
                        }
                      />

                {/* ✅ Lab test selection */}
                <FormControl fullWidth margin="normal">
                  <InputLabel>Select Lab Test</InputLabel>
                  <Select
                    value={selectedLabTestId}
                    onChange={(e) => {
                      setSelectedLabTestId(e.target.value);
                      const test = labTests.find((t) => t._id === e.target.value);
                      if (test) handleAddLabTest(test);
                    }}
                  >
                    <MenuItem value="">
                      <em>None</em>
                    </MenuItem>
                    {labTests.map((t) => (
                      <MenuItem key={t._id} value={t._id}>
                        {t.testName} (₹{t.price})
                      </MenuItem>
                    ))}

                  </Select>

                </FormControl>

                {/* Show selected lab tests with remove option */}
                <Box sx={{ mt: 1, display: "flex", flexWrap: "wrap", gap: 1 }}>
                  {prescription.labTests.map((t) => (
                    <Chip
                      key={t._id}
                      label={`${t.testName}`}
                      onDelete={() => handleRemoveLabTest(t._id)}
                      deleteIcon={<Cancel />}
                      color="secondary"
                      variant="outlined"
                    />
                  ))}
                </Box>
                 {/* ✅ Other tests (not available in lab) */}
                      <TextField
                        label="Other Tests (not available in lab)"
                        fullWidth
                        multiline
                        rows={2}
                        margin="normal"
                        value={prescription.otherLabtests}
                        onChange={(e) =>
                          setPrescription({ ...prescription, otherLabtests: e.target.value })
                        }
                      />
              </Box>
            </DialogContent>
            <DialogActions>
              <Button onClick={() => setSelectedAppointment(null)} color="error">
                Cancel
              </Button>
              <Button onClick={handlePrescriptionSubmit} variant="contained" color="primary">
                Save Prescription
              </Button>
            </DialogActions>
          </Dialog>
        )}
      </Container>
      <Footer />
    </Box>
  );
};

 export default DoctorDashboard;
// import React, { useEffect, useState } from "react";
// import {
//   Box,
//   Card,
//   CardContent,
//   Typography,
//   Button,
//   Table,
//   TableBody,
//   TableCell,
//   TableContainer,
//   TableHead,
//   TableRow,
//   Paper,
//   CircularProgress,
// } from "@mui/material";
// import axios from "axios";
// import Footer from "./Footer";
// import { useNavigate } from "react-router-dom";
// import { loadRazorpayScript, openRazorpayCheckout } from "../utils/razorpayHelper";

// const DoctorPrescriptions = () => {
//   const [prescriptions, setPrescriptions] = useState([]);
//   const [selectedPrescription, setSelectedPrescription] = useState(null);
//   const [totalAmount, setTotalAmount] = useState(0);
//   const [loading, setLoading] = useState(true);
//   const [errorMsg, setErrorMsg] = useState("");
//   const navigate = useNavigate();
//   const doctorId = localStorage.getItem("doctorId");

//   useEffect(() => {
//     if (!doctorId) {
//       setErrorMsg("Doctor ID not found. Please login first.");
//       setLoading(false);
//       return;
//     }

//     const fetchPrescriptions = async () => {
//       try {
//         const res = await axios.get(`http://localhost:5000/prescriptions/doctor/${doctorId}`);

//         // Add isPaid field based on paymentStatus
//         const updatedPrescriptions = res.data.map((presc) => ({
//           ...presc,
//           isPaid: presc.paymentStatus === "completed" || presc.paymentStatus === "cash",
//         }));

//         setPrescriptions(updatedPrescriptions);
//       } catch (err) {
//         console.error("Error fetching prescriptions:", err);
//         setErrorMsg(
//           "Failed to load prescriptions. Make sure the server is running and doctor ID is valid."
//         );
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchPrescriptions();
//   }, [doctorId]);

//   const handleSelectPrescription = (presc) => {
//     setSelectedPrescription(presc);

//     // Calculate total amount
//     const total = presc.medicines.reduce(
//       (sum, med) => (med.status === "available" ? sum + med.quantity * med.price : sum),
//       0
//     );
//     setTotalAmount(total);
//   };

//   const handleGenerateBill = async () => {
//     if (!selectedPrescription) return;

//     try {
//       const res = await axios.post(
//         `http://localhost:5000/prescriptions/dispense/${selectedPrescription._id}`
//       );

//       alert(`💵 Bill Generated: ₹${res.data.totalAmount}`);
//       setSelectedPrescription(res.data.prescription);
//       setTotalAmount(res.data.totalAmount);

//       // Update local state so card becomes blurred
//       setPrescriptions((prev) =>
//         prev.map((p) =>
//           p._id === res.data.prescription._id
//             ? { ...p, isPaid: res.data.prescription.dispensed || p.isPaid }
//             : p
//         )
//       );
//     } catch (err) {
//       console.error(err);
//       alert("❌ Failed to generate bill");
//     }
//   };

//   const handlePayNowPrescription = async () => {
//     if (!selectedPrescription) return alert("Select a prescription first");

//     if (selectedPrescription.isPaid) return alert("Payment already completed");

//     try {
//       const useUPI = window.confirm("Click OK to pay by UPI. Click Cancel to mark as Cash.");
//       if (!useUPI) {
//         await axios.post("http://localhost:5000/api/payments/cash", {
//           refId: selectedPrescription._id,
//           refType: "prescription",
//           amount: totalAmount,
//         });
//         alert("Payment completed (Cash).");

//         // Update local state
//         setSelectedPrescription({ ...selectedPrescription, isPaid: true });
//         setPrescriptions((prev) =>
//           prev.map((p) =>
//             p._id === selectedPrescription._id ? { ...p, isPaid: true } : p
//           )
//         );
//         return;
//       }

//       const orderRes = await axios.post("http://localhost:5000/api/payments/create-order", {
//         amount: totalAmount,
//         refId: selectedPrescription._id,
//         refType: "prescription",
//       });

//       const { order, payment, key } = orderRes.data;
//       await loadRazorpayScript();

//       openRazorpayCheckout({
//         order,
//         key,
//         onSuccess: async (response) => {
//           await axios.post("http://localhost:5000/api/payments/verify", {
//             razorpay_order_id: response.razorpay_order_id,
//             razorpay_payment_id: response.razorpay_payment_id,
//             razorpay_signature: response.razorpay_signature,
//             paymentId: payment._id,
//           });

//           alert("Payment completed!");
//           setSelectedPrescription({ ...selectedPrescription, isPaid: true });
//           setPrescriptions((prev) =>
//             prev.map((p) =>
//               p._id === selectedPrescription._id ? { ...p, isPaid: true } : p
//             )
//           );
//         },
//         onFailure: (err) => {
//           console.error("Payment failed", err);
//           alert("Payment failed or cancelled.");
//         },
//       });
//     } catch (err) {
//       console.error(err);
//       alert("Payment flow failed");
//     }
//   };

//   if (loading) {
//     return (
//       <Box sx={{ display: "flex", justifyContent: "center", mt: 10 }}>
//         <CircularProgress />
//       </Box>
//     );
//   }

//   if (errorMsg) {
//     return (
//       <Box sx={{ p: 4, textAlign: "center" }}>
//         <Typography variant="h6" color="error" gutterBottom>
//           {errorMsg}
//         </Typography>
//         <Button variant="contained" onClick={() => navigate("/")}>
//           Go to Login
//         </Button>
//       </Box>
//     );
//   }

//   return (
//     <Box sx={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
//       <Box sx={{ flexGrow: 1, p: 4 }}>
//         <Typography variant="h4" align="center" gutterBottom sx={{ color: "#1976d2" }}>
//           Doctor Prescriptions
//         </Typography>

//         {prescriptions.length === 0 ? (
//           <Typography align="center" sx={{ mt: 4 }}>
//             No prescriptions available.
//           </Typography>
//         ) : (
//           <Box
//             sx={{
//               display: "flex",
//               gap: 3,
//               flexWrap: "wrap",
//               justifyContent: "center",
//               mb: 4,
//             }}
//           >
//             {prescriptions.map((presc) => (
//               <Card
//                 key={presc._id}
//                 sx={{
//                   width: 300,
//                   cursor: "pointer",
//                   boxShadow: 6,
//                   borderRadius: 3,
//                   filter: presc.isPaid ? "blur(3px)" : "none",
//                   pointerEvents: presc.isPaid ? "none" : "auto",
//                   "&:hover": { transform: "scale(1.03)", boxShadow: 12, background: "#e3f2fd" },
//                 }}
//                 onClick={() => handleSelectPrescription(presc)}
//               >
//                 <CardContent>
//                   <Typography variant="h6">Patient: {presc.patientId?.name}</Typography>
//                   <Typography variant="body2">ID: {presc.patientId?.regId}</Typography>
//                   <Typography variant="body2">
//                     Date: {new Date(presc.date).toLocaleDateString()}
//                   </Typography>
//                 </CardContent>
//               </Card>
//             ))}
//           </Box>
//         )}

//         {selectedPrescription && (
//           <Box>
//             <Typography variant="h5" gutterBottom>
//               Medicines for {selectedPrescription.patientId?.name}
//             </Typography>

//             <TableContainer component={Paper} sx={{ mb: 2 }}>
//               <Table>
//                 <TableHead>
//                   <TableRow>
//                     <TableCell>Medicine Name</TableCell>
//                     <TableCell>Status</TableCell>
//                     <TableCell>Quantity</TableCell>
//                     <TableCell>Price (₹)</TableCell>
//                     <TableCell>Amount (₹)</TableCell>
//                   </TableRow>
//                 </TableHead>
//                 <TableBody>
//                   {selectedPrescription.medicines.map((med) => (
//                     <TableRow key={med.medicineId}>
//                       <TableCell>{med.name}</TableCell>
//                       <TableCell>{med.status}</TableCell>
//                       <TableCell>{med.quantity}</TableCell>
//                       <TableCell>{med.price}</TableCell>
//                       <TableCell>{med.price * med.quantity}</TableCell>
//                     </TableRow>
//                   ))}
//                 </TableBody>
//               </Table>
//             </TableContainer>

//             <Typography variant="h6" gutterBottom>
//               Total Amount: ₹{totalAmount}
//             </Typography>

//             <Button
//               variant="contained"
//               color="primary"
//               onClick={handleGenerateBill}
//               sx={{ mr: 2 }}
//               disabled={selectedPrescription.isPaid}
//             >
//               Generate Bill
//             </Button>
//             <Button
//               variant="contained"
//               color="success"
//               onClick={handlePayNowPrescription}
//               disabled={selectedPrescription.isPaid}
//             >
//               Pay Now
//             </Button>
//           </Box>
//         )}

//         {/* <Button variant="outlined" sx={{ mt: 4 }} onClick={() => navigate("/pharmacist-dashboard")}>
//           Go Back
//         </Button> */}
//       </Box>

//       <Footer />
//     </Box>
//   );
// };

// export default DoctorPrescriptions;
