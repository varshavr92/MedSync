import React, { useEffect, useState } from "react";
import { Box, Typography, Button, Divider } from "@mui/material";
import axios from "axios";

const PharmacyBill = ({ prescriptionId }) => {
  const [data, setData] = useState(null);

  useEffect(() => {
    const fetchBill = async () => {
      try {
        const res = await axios.get(
          `http://localhost:5000/prescriptions/${prescriptionId}/bill`
        );
        setData(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchBill();
  }, [prescriptionId]);

  if (!data) return <p>Loading...</p>;

  const paymentDateFormatted = data.paymentDate
    ? new Date(data.paymentDate).toLocaleString()
    : "N/A";

  return (
    <Box
      sx={{
        maxWidth: 650,
        margin: "40px auto",
        padding: 4,
        borderRadius: 3,
        boxShadow: 6,
        backgroundColor: "#ffffff",
        border: "1px solid #e0e0e0",
      }}
    >
      <Typography
        variant="h4"
        align="center"
        gutterBottom
        sx={{ color: "#1976d2", fontWeight: 600 }}
      >
        Pharmacy Receipt
      </Typography>

      <Divider sx={{ mb: 2 }} />

      <Box sx={{ mb: 3 }}>
        <Typography sx={{ mb: 1 }}>
          <strong>Patient:</strong> {data.patientName} (ID: {data.patientRegId})
        </Typography>
        <Typography sx={{ mb: 1 }}>
          <strong>Phone:</strong> {data.patientPhone}
        </Typography>
      </Box>

      <Divider sx={{ mb: 2 }} />

      <Box sx={{ mb: 3 }}>
        <Typography variant="h6" sx={{ mb: 1, color: "#1976d2" }}>
          Items Purchased:
        </Typography>
        {data.medicines && data.medicines.length > 0 ? (
          <ul style={{ paddingLeft: "20px" }}>
            {data.medicines.map((m, idx) => (
              <li key={idx} style={{ marginBottom: "6px" }}>
                {m.name} - {m.quantity} x ₹{m.price} = ₹{m.price * m.quantity}
              </li>
            ))}
          </ul>
        ) : (
          <Typography>No medicines purchased</Typography>
        )}

        {data.otherMedicines && (
          <Typography sx={{ mt: 1 }}>
            <strong>Other Medicines:</strong> {data.otherMedicines}
          </Typography>
        )}
      </Box>

      <Divider sx={{ mb: 2 }} />

      <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
        Total Paid: ₹{data.totalAmount}
      </Typography>

      <Typography sx={{ mb: 2 }}>
        <strong>Payment Date:</strong> {paymentDateFormatted}
      </Typography>

      <Button
        variant="contained"
        color="primary"
        sx={{ mt: 2 }}
        onClick={() => window.print()}
      >
        🖨 Print
      </Button>
    </Box>
  );
};

export default PharmacyBill;
