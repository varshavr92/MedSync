
// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import { Button, Typography, CircularProgress, Alert } from "@mui/material";

// const BillingPage = () => {
//   const [bills, setBills] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   useEffect(() => {
//     const fetchBills = async () => {
//       try {
//         const res = await axios.get("http://localhost:5000/prescriptions/billing/full");
//         setBills(Array.isArray(res.data) ? res.data : []);
//       } catch (err) {
//         console.error("Error fetching bills:", err);
//         setError("Failed to fetch bills");
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchBills();
//   }, []);

//   const handlePrint = (bill) => {
//     const win = window.open("", "PRINT", "width=600,height=600");
//     win.document.write(`<h1>Bill for ${bill.patientName}</h1>`);
//     win.document.write(`<p>Total Amount: ₹${bill.totalAmount}</p>`);
//     win.document.write(`<p>Payment Status: ${bill.paymentStatus}</p>`);
//     win.document.close();
//     win.focus();
//     win.print();
//   };

//   if (loading) return <CircularProgress />;
//   if (error) return <Alert severity="error">{error}</Alert>;

//   return (
//     <div style={{ padding: "30px" }}>
//       <Typography variant="h4" gutterBottom>
//         Billing Page
//       </Typography>
//       {Array.isArray(bills) && bills.length > 0 ? (
//         bills.map((b) => (
//           <div
//             key={b.prescriptionId}
//             style={{ border: "1px solid gray", padding: 10, marginBottom: 10 }}
//           >
//             <Typography>
//               <strong>{b.patientName || "N/A"}</strong> - ₹{b.totalAmount || 0}
//             </Typography>
//             <Button variant="contained" onClick={() => handlePrint(b)}>
//               View & Print Bill
//             </Button>
//           </div>
//         ))
//       ) : (
//         <Typography>No bills found</Typography>
//       )}
//     </div>
//   );
// };

// export default BillingPage;

import React, { useEffect, useState } from "react";
import { Box, Card, CardContent, Typography, Button, CircularProgress, Alert, Divider } from "@mui/material";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const BillingPage = () => {
  const [bills, setBills] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate()

  useEffect(() => {
    const fetchBills = async () => {
      try {
        const res = await axios.get("http://localhost:5000/prescriptions/billing/full");
        setBills(Array.isArray(res.data) ? res.data : []);
      } catch (err) {
        console.error("Error fetching bills:", err);
        setError("Failed to fetch bills");
      } finally {
        setLoading(false);
      }
    };
    fetchBills();
  }, []);

  const handlePrint = (bill) => {
    const win = window.open("", "PRINT", "width=600,height=600");
    win.document.write(`<h1>Bill for ${bill.patientName}</h1>`);
    win.document.write(`<p>Total Amount: ₹${bill.totalAmount}</p>`);
    win.document.write(`<p>Payment Status: ${bill.paymentStatus}</p>`);
    win.document.close();
    win.focus();
    win.print();
  };

  if (loading)
    return (
      <Box sx={{ display: "flex", justifyContent: "center", mt: 10 }}>
        <CircularProgress />
      </Box>
    );

  if (error)
    return (
      <Box sx={{ mt: 4, mx: "auto", width: "80%" }}>
        <Alert severity="error">{error}</Alert>
      </Box>
    );

  return (
    <Box sx={{ p: { xs: 2, sm: 4 }, minHeight: "100vh" }}>
      <Typography variant="h4" gutterBottom sx={{ textAlign: "center", color: "#1976d2", mb: 3 }}>
        Billing Page
      </Typography>

      <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
        {Array.isArray(bills) && bills.length > 0 ? (
          bills.map((bill) => (
            <Card
              key={bill.prescriptionId}
              sx={{
                p: 2,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                boxShadow: 4,
                borderRadius: 2,
                backgroundColor: "#ffffff",
                "&:hover": { boxShadow: 6, transform: "scale(1.02)" },
              }}
            >
              <CardContent sx={{ flex: 1 }}>
                <Typography variant="h6">{bill.patientName || "N/A"}</Typography>
                <Typography variant="body2" color="textSecondary">
                  Total Amount: ₹{bill.totalAmount || 0}
                </Typography>
                <Typography variant="body2" color={bill.paymentStatus === "completed" ? "green" : "red"}>
                  Payment Status: {bill.paymentStatus || "pending"}
                </Typography>
              </CardContent>
              <Button
                variant="contained"
                color="primary"
                sx={{ ml: 2, whiteSpace: "nowrap" }}
                onClick={() => handlePrint(bill)}
              >
                View & Print
              </Button>
            </Card>
          ))
        ) : (
          <Typography align="center" sx={{ mt: 4 }}>
            No bills found
          </Typography>
        )}
      </Box>
      <Button
                variant="outlined"
                sx={{ mt: 3 }}
                onClick={() => navigate(-1)}
              >
                Go Back
              </Button>
    </Box>
  );
};

export default BillingPage;
