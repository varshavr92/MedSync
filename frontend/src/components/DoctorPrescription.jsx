


// // import React, { useEffect, useState } from "react";
// // import {
// //   Box,
// //   Card,
// //   CardContent,
// //   Typography,
// //   Button,
// //   Table,
// //   TableBody,
// //   TableCell,
// //   TableContainer,
// //   TableHead,
// //   TableRow,
// //   Paper,
// //   CircularProgress,
// // } from "@mui/material";
// // import axios from "axios";
// // import Footer from "./Footer";
// // import { useNavigate } from "react-router-dom";
// // import { loadRazorpayScript, openRazorpayCheckout } from "../utils/razorpayHelper";

// // const DoctorPrescriptions = () => {
// //   const [prescriptions, setPrescriptions] = useState([]);
// //   const [selectedPrescription, setSelectedPrescription] = useState(null);
// //   const [totalAmount, setTotalAmount] = useState(0);
// //   const [loading, setLoading] = useState(true);
// //   const [errorMsg, setErrorMsg] = useState("");
// //   const navigate = useNavigate();
// //   const doctorId = localStorage.getItem("doctorId");

// //   useEffect(() => {
// //     if (!doctorId) {
// //       setErrorMsg("Doctor ID not found. Please login first.");
// //       setLoading(false);
// //       return;
// //     }

// //     const fetchPrescriptions = async () => {
// //       try {
// //         const res = await axios.get(`http://localhost:5000/prescriptions/doctor/${doctorId}`);
// //         setPrescriptions(res.data);
// //       } catch (err) {
// //         console.error("Error fetching prescriptions:", err);
// //         setErrorMsg(
// //           "Failed to load prescriptions. Make sure the server is running and doctor ID is valid."
// //         );
// //       } finally {
// //         setLoading(false);
// //       }
// //     };

// //     fetchPrescriptions();
// //   }, [doctorId]);

// //   const handleSelectPrescription = (presc) => {
// //     setSelectedPrescription(presc);

// //     const total = presc.medicines.reduce(
// //       (sum, med) => (med.status === "available" ? sum + med.quantity * med.price : sum),
// //       0
// //     );
// //     setTotalAmount(total);
// //   };

// //   const handleGenerateBill = async () => {
// //     if (!selectedPrescription) return;

// //     try {
// //       const res = await axios.post(
// //         `http://localhost:5000/prescriptions/dispense/${selectedPrescription._id}`
// //       );
// //       alert(`💵 Bill Generated: ₹${res.data.totalAmount}`);

// //       // Update local state
// //       setSelectedPrescription((prev) => ({
// //         ...prev,
// //         totalAmount: res.data.totalAmount,
// //         dispensed: true,
// //       }));

// //       // Update prescriptions array to mark as paid if already cash/UPI
// //       setPrescriptions((prev) =>
// //         prev.map((p) =>
// //           p._id === selectedPrescription._id
// //             ? { ...p, isPaid: p.paymentStatus === "completed" || p.paymentStatus === "cash" }
// //             : p
// //         )
// //       );
// //     } catch (err) {
// //       console.error(err);
// //       alert("❌ Failed to generate bill");
// //     }
// //   };

  

// //   const handlePayNowPrescription = async () => {
// //   if (!selectedPrescription) {
// //     return alert("❌ Select a prescription first");
// //   }

// //   // Calculate totalAmount safely
// //   const total = selectedPrescription.medicines.reduce(
// //     (sum, med) => sum + (med.quantity || 0) * (med.price || 0),
// //     0
// //   );

// //   if (total <= 0) {
// //     return alert("❌ Total amount is 0. Cannot pay for empty or unavailable medicines.");
// //   }

// //   setTotalAmount(total); // update state

// //   try {
// //     const useUPI = window.confirm(
// //       "Click OK to pay by UPI. Click Cancel to mark as Cash."
// //     );

// //     if (!useUPI) {
// //       // Cash payment
// //       const cashRes = await axios.post("http://localhost:5000/api/payments/cash", {
// //         refId: selectedPrescription._id,
// //         refType: "prescription",
// //         amount: total,
// //       });

// //       alert("✅ Payment completed (Cash).");

// //       setSelectedPrescription((prev) => ({
// //         ...prev,
// //         paymentStatus: "cash",
// //         isPaid: true,
// //       }));

// //       setPrescriptions((prev) =>
// //         prev.map((p) =>
// //           p._id === selectedPrescription._id ? { ...p, isPaid: true } : p
// //         )
// //       );

// //       return;
// //     }

// //     // Razorpay payment
// //     console.log("Creating Razorpay order:", {
// //       amount: total,
// //       refId: selectedPrescription._id,
// //       refType: "prescription",
// //     });

// //     const orderRes = await axios.post(
// //       "http://localhost:5000/api/payments/create-order",
// //       {
// //         amount: total,
// //         refId: selectedPrescription._id,
// //         refType: "prescription",
// //       }
// //     );

// //     const { order, payment, key } = orderRes.data;

// //     await loadRazorpayScript();

// //     openRazorpayCheckout({
// //       order,
// //       key,
// //       onSuccess: async (response) => {
// //         await axios.post("http://localhost:5000/api/payments/verify", {
// //           razorpay_order_id: response.razorpay_order_id,
// //           razorpay_payment_id: response.razorpay_payment_id,
// //           razorpay_signature: response.razorpay_signature,
// //           paymentId: payment._id,
// //         });

// //         alert("✅ Payment completed via UPI!");
// //         setSelectedPrescription((prev) => ({
// //           ...prev,
// //           paymentStatus: "completed",
// //           isPaid: true,
// //         }));
// //         setPrescriptions((prev) =>
// //           prev.map((p) =>
// //             p._id === selectedPrescription._id ? { ...p, isPaid: true } : p
// //           )
// //         );
// //       },
// //       onFailure: (err) => {
// //         console.error("Payment failed", err);
// //         alert("❌ Payment failed or cancelled.");
// //       },
// //     });
// //   } catch (err) {
// //     console.error("Payment flow failed", err.response || err);
// //     alert(
// //       "❌ Payment flow failed. Check console for details. Ensure amount > 0 and server is running."
// //     );
// //   }
// // };


// //   if (loading) {
// //     return (
// //       <Box sx={{ display: "flex", justifyContent: "center", mt: 10 }}>
// //         <CircularProgress />
// //       </Box>
// //     );
// //   }

// //   if (errorMsg) {
// //     return (
// //       <Box sx={{ p: 4, textAlign: "center" }}>
// //         <Typography variant="h6" color="error" gutterBottom>
// //           {errorMsg}
// //         </Typography>
// //         <Button variant="contained" onClick={() => navigate("/")}>
// //           Go to Login
// //         </Button>
// //       </Box>
// //     );
// //   }

// //   return (
// //     <Box sx={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
// //       <Box sx={{ flexGrow: 1, p: 4 }}>
// //         <Typography variant="h4" align="center" gutterBottom sx={{ color: "#1976d2" }}>
// //           Doctor Prescriptions
// //         </Typography>

// //         {prescriptions.length === 0 ? (
// //           <Typography align="center" sx={{ mt: 4 }}>
// //             No prescriptions available.
// //           </Typography>
// //         ) : (
// //           <Box sx={{ display: "flex", gap: 3, flexWrap: "wrap", justifyContent: "center", mb: 4 }}>
// //             {prescriptions.map((presc) => (
// //               <Card
// //                 key={presc._id}
// //                 sx={{
// //                   width: 300,
// //                   cursor: "pointer",
// //                   boxShadow: 6,
// //                   borderRadius: 3,
// //                   "&:hover": { transform: "scale(1.03)", boxShadow: 12, background: "#e3f2fd" },
// //                   filter: presc.isPaid ? "blur(3px)" : "none",
// //                   opacity: presc.isPaid ? 0.6 : 1,
// //                   pointerEvents: presc.isPaid ? "none" : "auto",
// //                 }}
// //                 onClick={() => handleSelectPrescription(presc)}
// //               >
// //                 <CardContent>
// //                   <Typography variant="h6">Patient: {presc.patientId?.name}</Typography>
// //                   <Typography variant="body2">ID: {presc.patientId?.regId}</Typography>
// //                   <Typography variant="body2">
// //                     Date: {new Date(presc.date).toLocaleDateString()}
// //                   </Typography>
// //                 </CardContent>
// //               </Card>
// //             ))}
// //           </Box>
// //         )}

// //         {selectedPrescription && (
// //           <Box>
// //             <Typography variant="h5" gutterBottom>
// //               Medicines for {selectedPrescription.patientId?.name}
// //             </Typography>

// //             <TableContainer component={Paper} sx={{ mb: 2 }}>
// //               <Table>
// //                 <TableHead>
// //                   <TableRow>
// //                     <TableCell>Medicine Name</TableCell>
// //                     <TableCell>Status</TableCell>
// //                     <TableCell>Quantity</TableCell>
// //                     <TableCell>Price (₹)</TableCell>
// //                     <TableCell>Amount (₹)</TableCell>
// //                   </TableRow>
// //                 </TableHead>
// //                 <TableBody>
// //                   {selectedPrescription.medicines.map((med) => (
// //                     <TableRow key={med.medicineId}>
// //                       <TableCell>{med.name}</TableCell>
// //                       <TableCell>{med.status}</TableCell>
// //                       <TableCell>{med.quantity}</TableCell>
// //                       <TableCell>{med.price}</TableCell>
// //                       <TableCell>{med.price * med.quantity}</TableCell>
// //                     </TableRow>
// //                   ))}
// //                 </TableBody>
// //               </Table>
// //             </TableContainer>

// //             <Typography variant="h6" gutterBottom>
// //               Total Amount: ₹{totalAmount}
// //             </Typography>

// //             <Button variant="contained" color="primary" onClick={handleGenerateBill} sx={{ mr: 2 }}>
// //               Generate Bill
// //             </Button>
// //             <Button
// //               variant="contained"
// //               color="success"
// //               onClick={handlePayNowPrescription}
// //               disabled={selectedPrescription.isPaid}
// //             >
// //               Pay Now
// //             </Button>
// //           </Box>
// //         )}

// //         <Button
// //           variant="outlined"
// //           sx={{ mt: 4 }}
// //           onClick={() => navigate("/pharmacist-dashboard")}
// //         >
// //           Go Back
// //         </Button>
// //       </Box>

// //       <Footer />
// //     </Box>
// //   );
// // };

// // export default DoctorPrescriptions;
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
//         // Ensure each medicine has a status
//         const dataWithStatus = res.data.map((p) => ({
//           ...p,
//           medicines: p.medicines.map((m) => ({
//             ...m,
//             status: m.status || "available", // fallback to available
//           })),
//         }));
//         setPrescriptions(dataWithStatus);
//       } catch (err) {
//         console.error("Error fetching prescriptions:", err);
//         setErrorMsg("Failed to load prescriptions. Make sure the server is running and doctor ID is valid.");
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchPrescriptions();
//   }, [doctorId]);

//   const handleSelectPrescription = (presc) => {
//     setSelectedPrescription(presc);

//     const total = presc.medicines.reduce(
//       (sum, med) => sum + (med.quantity || 0) * (med.price || 0),
//       0
//     );
//     setTotalAmount(total);
//   };

//   const handleGenerateBill = async () => {
//     if (!selectedPrescription) return;

//     try {
//       const res = await axios.post(
//         `http://localhost:5000/prescriptions/bill/${selectedPrescription._id}`
//       );
//       alert(`💵 Bill Generated: ₹${res.data.totalAmount}`);

//       // Update local state
//       setSelectedPrescription((prev) => ({
//         ...prev,
//         totalAmount: res.data.totalAmount,
//         dispensed: true,
//       }));

//       setPrescriptions((prev) =>
//         prev.map((p) =>
//           p._id === selectedPrescription._id
//             ? { ...p, dispensed: true }
//             : p
//         )
//       );
//     } catch (err) {
//       console.error(err);
//       alert("❌ Failed to generate bill");
//     }
//   };

//   const handlePayNowPrescription = async () => {
//     if (!selectedPrescription) return alert("❌ Select a prescription first");

//     const total = selectedPrescription.medicines.reduce(
//       (sum, med) => sum + (med.quantity || 0) * (med.price || 0),
//       0
//     );

//     if (total <= 0) return alert("❌ Total amount is 0. Cannot pay for empty or unavailable medicines.");

//     try {
//       const useCash = window.confirm("Click OK to pay by Cash. Click Cancel to skip Cash.");
//       if (useCash) {
//         await axios.post(`http://localhost:5000/prescriptions/pay/${selectedPrescription._id}`, {
//           method: "cash",
//         });
//         alert("✅ Payment completed (Cash)");
//         setSelectedPrescription((prev) => ({
//           ...prev,
//           paymentStatus: "completed",
//           isPaid: true,
//         }));
//         setPrescriptions((prev) =>
//           prev.map((p) =>
//             p._id === selectedPrescription._id ? { ...p, isPaid: true } : p
//           )
//         );
//       }
//     } catch (err) {
//       console.error("Payment failed:", err);
//       alert("❌ Payment failed. Check console for details.");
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
//           <Box sx={{ display: "flex", gap: 3, flexWrap: "wrap", justifyContent: "center", mb: 4 }}>
//             {prescriptions.map((presc) => (
//               <Card
//                 key={presc._id}
//                 sx={{
//                   width: 300,
//                   cursor: "pointer",
//                   boxShadow: 6,
//                   borderRadius: 3,
//                   "&:hover": { transform: "scale(1.03)", boxShadow: 12, background: "#e3f2fd" },
//                   filter: presc.isPaid ? "blur(3px)" : "none",
//                   opacity: presc.isPaid ? 0.6 : 1,
//                   pointerEvents: presc.isPaid ? "none" : "auto",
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
//                   {selectedPrescription.medicines.map((med, idx) => (
//                     <TableRow key={idx}>
//                       <TableCell>{med.name}</TableCell>
//                       <TableCell>{med.status || "available"}</TableCell>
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

//             <Button variant="contained" color="primary" onClick={handleGenerateBill} sx={{ mr: 2 }}>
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

//         <Button
//           variant="outlined"
//           sx={{ mt: 4 }}
//           onClick={() => navigate("/pharmacist-dashboard")}
//         >
//           Go Back
//         </Button>
//       </Box>

//       <Footer />
//     </Box>
//   );
// };

// export default DoctorPrescriptions;
import React, { useEffect, useState } from "react";
import {
  Box,
  Card,
  CardContent,
  Typography,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  CircularProgress,
} from "@mui/material";
import axios from "axios";
import Footer from "./Footer";
import { useNavigate } from "react-router-dom";
import { loadRazorpayScript, openRazorpayCheckout } from "../utils/razorpayHelper";

const DoctorPrescriptions = () => {
  const [prescriptions, setPrescriptions] = useState([]);
  const [selectedPrescription, setSelectedPrescription] = useState(null);
  const [totalAmount, setTotalAmount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState("");
  const navigate = useNavigate();
  const doctorId = localStorage.getItem("doctorId");

  useEffect(() => {
    if (!doctorId) {
      setErrorMsg("Doctor ID not found. Please login first.");
      setLoading(false);
      return;
    }

    const fetchPrescriptions = async () => {
      try {
        const res = await axios.get(
          `http://localhost:5000/prescriptions/doctor/${doctorId}`
        );
        setPrescriptions(res.data);
      } catch (err) {
        console.error("Error fetching prescriptions:", err);
        setErrorMsg(
          "Failed to load prescriptions. Make sure the server is running and doctor ID is valid."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchPrescriptions();
  }, [doctorId]);

  const handleSelectPrescription = (presc) => {
    setSelectedPrescription(presc);

    const total = presc.medicines.reduce((sum, med) => {
      const qty = med.quantity || 0;
      const price = med.price || 0;
      return sum + qty * price;
    }, 0);

    setTotalAmount(total);
  };

  const handleGenerateBill = async () => {
    if (!selectedPrescription) return;

    try {
      const res = await axios.post(
        `http://localhost:5000/prescriptions/bill/${selectedPrescription._id}`
      );
      alert(`💵 Bill Generated: ₹${res.data.totalAmount}`);

      // Update local state
      setSelectedPrescription((prev) => ({
        ...prev,
        totalAmount: res.data.totalAmount,
        dispensed: true,
      }));

      setPrescriptions((prev) =>
        prev.map((p) =>
          p._id === selectedPrescription._id
            ? { ...p, dispensed: true }
            : p
        )
      );
    } catch (err) {
      console.error(err);
      alert("❌ Failed to generate bill");
    }
  };

  const handlePayNowPrescription = async () => {
    if (!selectedPrescription) {
      return alert("❌ Select a prescription first");
    }

    const total = selectedPrescription.medicines.reduce((sum, med) => {
      const qty = med.quantity || 0;
      const price = med.price || 0;
      return sum + qty * price;
    }, 0);

    if (total <= 0) {
      return alert("❌ Total amount is 0. Cannot pay for empty or unavailable medicines.");
    }

    setTotalAmount(total);

    try {
      const useUPI = window.confirm(
        "Click OK to pay by UPI. Click Cancel to mark as Cash."
      );

      if (!useUPI) {
        // Cash payment
        await axios.post("http://localhost:5000/api/payments/cash", {
          refId: selectedPrescription._id,
          refType: "prescription",
          amount: total,
        });

        alert("✅ Payment completed (Cash).");

        setSelectedPrescription((prev) => ({
          ...prev,
          paymentStatus: "cash",
          isPaid: true,
        }));

        setPrescriptions((prev) =>
          prev.map((p) =>
            p._id === selectedPrescription._id ? { ...p, isPaid: true } : p
          )
        );

        return;
      }

      // Razorpay payment
      const orderRes = await axios.post(
        "http://localhost:5000/api/payments/create-order",
        {
          amount: total,
          refId: selectedPrescription._id,
          refType: "prescription",
        }
      );

      const { order, payment, key } = orderRes.data;

      await loadRazorpayScript();

      openRazorpayCheckout({
        order,
        key,
        onSuccess: async (response) => {
          await axios.post("http://localhost:5000/api/payments/verify", {
            razorpay_order_id: response.razorpay_order_id,
            razorpay_payment_id: response.razorpay_payment_id,
            razorpay_signature: response.razorpay_signature,
            paymentId: payment._id,
          });

          alert("✅ Payment completed via UPI!");
          setSelectedPrescription((prev) => ({
            ...prev,
            paymentStatus: "completed",
            isPaid: true,
          }));
          setPrescriptions((prev) =>
            prev.map((p) =>
              p._id === selectedPrescription._id ? { ...p, isPaid: true } : p
            )
          );
        },
        onFailure: (err) => {
          console.error("Payment failed", err);
          alert("❌ Payment failed or cancelled.");
        },
      });
    } catch (err) {
      console.error("Payment flow failed", err.response || err);
      alert(
        "❌ Payment flow failed. Check console for details. Ensure amount > 0 and server is running."
      );
    }
  };

  if (loading) {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", mt: 10 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (errorMsg) {
    return (
      <Box sx={{ p: 4, textAlign: "center" }}>
        <Typography variant="h6" color="error" gutterBottom>
          {errorMsg}
        </Typography>
        <Button variant="contained" onClick={() => navigate("/")}>
          Go to Login
        </Button>
      </Box>
    );
  }

  return (
    <Box sx={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
      <Box sx={{ flexGrow: 1, p: 4 }}>
        <Typography variant="h4" align="center" gutterBottom sx={{ color: "#1976d2" }}>
          Doctor Prescriptions
        </Typography>

        {prescriptions.length === 0 ? (
          <Typography align="center" sx={{ mt: 4 }}>
            No prescriptions available.
          </Typography>
        ) : (
          <Box
            sx={{
              display: "flex",
              gap: 3,
              flexWrap: "wrap",
              justifyContent: "center",
              mb: 4,
            }}
          >
            {prescriptions.map((presc) => (
              <Card
                key={presc._id}
                sx={{
                  width: 300,
                  cursor: "pointer",
                  boxShadow: 6,
                  borderRadius: 3,
                  "&:hover": { transform: "scale(1.03)", boxShadow: 12, background: "#e3f2fd" },
                  filter: presc.isPaid ? "blur(3px)" : "none",
                  opacity: presc.isPaid ? 0.6 : 1,
                  pointerEvents: presc.isPaid ? "none" : "auto",
                }}
                onClick={() => handleSelectPrescription(presc)}
              >
                <CardContent>
                  <Typography variant="h6">Patient: {presc.patientId?.name || "N/A"}</Typography>
                  <Typography variant="body2">ID: {presc.patientId?.regId || "N/A"}</Typography>
                  <Typography variant="body2">
                    Date: {presc.date ? new Date(presc.date).toLocaleDateString() : "N/A"}
                  </Typography>
                </CardContent>
              </Card>
            ))}
          </Box>
        )}

        {selectedPrescription && (
          <Box>
            <Typography variant="h5" gutterBottom>
              Medicines for {selectedPrescription.patientId?.name || "N/A"}
            </Typography>

            <TableContainer component={Paper} sx={{ mb: 2 }}>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>Medicine Name</TableCell>
                    <TableCell>Status</TableCell>
                    <TableCell>Quantity</TableCell>
                    <TableCell>Price (₹)</TableCell>
                    <TableCell>Amount (₹)</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {selectedPrescription.medicines.map((med, idx) => (
                    <TableRow key={idx}>
                      <TableCell>{med.name || med.medicineId?.name || "N/A"}</TableCell>
                      <TableCell>{med.status || med.medicineId?.status || "N/A"}</TableCell>
                      <TableCell>{med.quantity || 0}</TableCell>
                      <TableCell>{med.price || med.medicineId?.price || 0}</TableCell>
                      <TableCell>{(med.price || med.medicineId?.price || 0) * (med.quantity || 0)}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>

            <Typography variant="h6" gutterBottom>
              Total Amount: ₹{totalAmount}
            </Typography>

            <Button variant="contained" color="primary" onClick={handleGenerateBill} sx={{ mr: 2 }}>
              Generate Bill
            </Button>
            <Button
              variant="contained"
              color="success"
              onClick={handlePayNowPrescription}
              disabled={selectedPrescription.isPaid}
            >
              Pay Now
            </Button>
          </Box>
        )}

        <Button
          variant="outlined"
          sx={{ mt: 4 }}
          onClick={() => navigate("/pharmacist-dashboard")}
        >
          Go Back
        </Button>
      </Box>

      <Footer />
    </Box>
  );
};

export default DoctorPrescriptions;
