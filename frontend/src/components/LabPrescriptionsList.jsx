
// import React, { useEffect, useState } from "react";
// import { useNavigate, useParams } from "react-router-dom";
// import axios from "axios";
// import { Button, Typography, CircularProgress, Alert } from "@mui/material";

// const LabPrescriptionDetails = () => {
//   const { id } = useParams();
//   const [prescription, setPrescription] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const navigate = useNavigate()

//   useEffect(() => {
//     const fetchDetails = async () => {
//       try {
//         console.log("Fetching details for ID:", id);
//         const res = await axios.get(`http://localhost:5000/prescriptions/${id}/details`);
//         console.log("Prescription details:", res.data);
//         setPrescription(res.data);
//       } catch (err) {
//         console.error("Error fetching prescription details:", err);
//         setError("Failed to fetch prescription details");
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchDetails();
//   }, [id]);

//   const handleGenerateBill = async () => {
//     try {
//       const res = await axios.post(`/prescriptions/generate-bill/${id}`);
//       alert(res.data.message);
//       setPrescription((prev) => ({
//         ...prev,
//         dispensed: true,
//         totalAmount: res.data.totalAmount ?? prev.totalAmount,
//       }));
//     } catch (err) {
//       console.error("Error generating bill:", err);
//       alert("Failed to generate bill");
//     }
//   };

//   const handlePay = async () => {
//     try {
//       const method = window.confirm("Click OK for UPI, Cancel for Cash")
//         ? "upi"
//         : "cash";
//       await axios.post(`/prescriptions/pay/${id}`, { method });
//       alert(`Payment completed via ${method}`);
//       setPrescription((prev) => ({ ...prev, paymentStatus: "completed" }));
//     } catch (err) {
//       console.error("Payment error:", err);
//       alert("Failed to complete payment");
//     }
//   };

//   if (loading) return <CircularProgress />;
//   if (error) return <Alert severity="error">{error}</Alert>;
//   if (!prescription) return <Typography>No data found</Typography>;

//   return (
//     <div style={{ padding: "30px" }}>
//       <Typography variant="h4" gutterBottom>
//         Prescription Details
//       </Typography>

//       <Typography>
//         <strong>Patient:</strong> {prescription.patientName || "N/A"}
//       </Typography>
//       <Typography>
//         <strong>Doctor:</strong> {prescription.doctorName || "N/A"}
//       </Typography>
//       <Typography>
//         <strong>Tests:</strong>{" "}
//         {prescription.labTests?.length > 0
//           ? prescription.labTests.map((t) => t.testName).join(", ")
//           : "No tests"}
//       </Typography>
//       <Typography>
//         <strong>Total Amount:</strong> ₹{prescription.totalAmount ?? 0}
//       </Typography>
//       <Typography>
//         <strong>Payment Status:</strong> {prescription.paymentStatus || "pending"}
//       </Typography>
//       <Typography>
//         <strong>Dispensed:</strong> {prescription.dispensed ? "Yes" : "No"}
//       </Typography>

//       <div style={{ marginTop: 20 }}>
//         <Button
//           variant="contained"
//           sx={{ mr: 2 }}
//           onClick={handleGenerateBill}
//           disabled={prescription.dispensed}
//         >
//           Generate Bill
//         </Button>
//         <Button
//           variant="contained"
//           onClick={handlePay}
//           disabled={prescription.paymentStatus === "completed"}
//         >
//           Pay Now
//         </Button>
//       </div>
//       <Button
//                 variant="outlined"
//                 sx={{ mt: 3 }}
//                 onClick={() => navigate(-1)}
//               >
//                 Go Back
//               </Button>
//     </div>
//   );
// };

// export default LabPrescriptionDetails;
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import { Box, Button, Typography, CircularProgress, Alert, Card, CardContent, Divider } from "@mui/material";

const LabPrescriptionDetails = () => {
  const { id } = useParams();
  const [prescription, setPrescription] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchDetails = async () => {
      try {
        console.log("Fetching details for ID:", id);
        const res = await axios.get(`http://localhost:5000/prescriptions/${id}/details`);
        console.log("Prescription details:", res.data);
        setPrescription(res.data);
      } catch (err) {
        console.error("Error fetching prescription details:", err);
        setError("Failed to fetch prescription details");
      } finally {
        setLoading(false);
      }
    };
    fetchDetails();
  }, [id]);

  const handleGenerateBill = async () => {
    try {
      const res = await axios.post(`/prescriptions/generate-bill/${id}`);
      alert(res.data.message);
      setPrescription((prev) => ({
        ...prev,
        dispensed: true,
        totalAmount: res.data.totalAmount ?? prev.totalAmount,
      }));
    } catch (err) {
      console.error("Error generating bill:", err);
      alert("Failed to generate bill");
    }
  };

  const handlePay = async () => {
    try {
      const method = window.confirm("Click OK for UPI, Cancel for Cash") ? "upi" : "cash";
      await axios.post(`/prescriptions/pay/${id}`, { method });
      alert(`Payment completed via ${method}`);
      setPrescription((prev) => ({ ...prev, paymentStatus: "completed" }));
    } catch (err) {
      console.error("Payment error:", err);
      alert("Failed to complete payment");
    }
  };

  if (loading)
    return (
      <Box sx={{ display: "flex", justifyContent: "center", mt: 10 }}>
        <CircularProgress />
      </Box>
    );

  if (error)
    return (
      <Box sx={{ mt: 4, mx: "auto", width: "50%" }}>
        <Alert severity="error">{error}</Alert>
      </Box>
    );

  if (!prescription)
    return (
      <Typography align="center" sx={{ mt: 4 }}>
        No data found
      </Typography>
    );

  return (
    <Box
      sx={{
        p: { xs: 2, sm: 4 },
        minHeight: "100vh",
        
        display: "flex",
        justifyContent: "center",
      }}
    >
      <Card sx={{ maxWidth: 600, width: "100%", p: 2, boxShadow: 6 }}>
        <CardContent>
          <Typography variant="h4" gutterBottom sx={{ color: "#1976d2", textAlign: "center" }}>
            Prescription Details
          </Typography>
          <Divider sx={{ mb: 2 }} />

          <Typography variant="subtitle1" sx={{ mt: 1 }}>
            <strong>Patient:</strong> {prescription.patientName || "N/A"}
          </Typography>
          <Typography variant="subtitle1" sx={{ mt: 1 }}>
            <strong>Doctor:</strong> {prescription.doctorName || "N/A"}
          </Typography>
          <Typography variant="subtitle1" sx={{ mt: 1 }}>
            <strong>Tests:</strong>{" "}
            {prescription.labTests?.length > 0
              ? prescription.labTests.map((t) => t.testName).join(", ")
              : "No tests"}
          </Typography>
          <Typography variant="subtitle1" sx={{ mt: 1 }}>
            <strong>Total Amount:</strong> ₹{prescription.totalAmount ?? 0}
          </Typography>
          <Typography variant="subtitle1" sx={{ mt: 1 }}>
            <strong>Payment Status:</strong> {prescription.paymentStatus || "pending"}
          </Typography>
          <Typography variant="subtitle1" sx={{ mt: 1 }}>
            <strong>Dispensed:</strong> {prescription.dispensed ? "Yes" : "No"}
          </Typography>

          <Box sx={{ display: "flex", gap: 2, mt: 3, flexWrap: "wrap" }}>
            <Button
              variant="contained"
              color="primary"
              onClick={handleGenerateBill}
              disabled={prescription.dispensed}
              sx={{ flex: 1 }}
            >
              Generate Bill
            </Button>
            <Button
              variant="contained"
              color="success"
              onClick={handlePay}
              disabled={prescription.paymentStatus === "completed"}
              sx={{ flex: 1 }}
            >
              Pay Now
            </Button>
          </Box>

          
        </CardContent>
      </Card>
      
    </Box>
  );
};

export default LabPrescriptionDetails;
