import React, { useEffect, useState } from "react";
import {
  Box,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Button,
} from "@mui/material";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import PharmacyBill from "./PharmacyBill";

const PharBillingTable = () => {
  const [bills, setBills] = useState([]);
  const [selectedPrescriptionId, setSelectedPrescriptionId] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchBillingData = async () => {
      try {
        const res = await axios.get("http://localhost:5000/prescriptions/billing");
        setBills(res.data);
      } catch (err) {
        console.error("Error fetching billing data:", err);
      }
    };
    fetchBillingData();
  }, []);

  if (selectedPrescriptionId) {
    return (
      <Box sx={{ p: 4 }}>
        <Button
          variant="contained"
          color="primary"
          onClick={() => setSelectedPrescriptionId(null)}
          sx={{ mb: 3 }}
        >
          ⬅ Back to Billing List
        </Button>
        <PharmacyBill prescriptionId={selectedPrescriptionId} />
      </Box>
    );
  }

  return (
    <Box sx={{ p: 4 }}>
      <Typography
        variant="h4"
        align="center"
        gutterBottom
        sx={{ fontWeight: 600, color: "#1976d2" }}
      >
        Patient Billing
      </Typography>

      <TableContainer
        component={Paper}
        sx={{
          boxShadow: 4,
          borderRadius: 2,
          overflow: "hidden",
        }}
      >
        <Table>
          <TableHead sx={{ backgroundColor: "#f5f5f5" }}>
            <TableRow>
              {["Patient ID", "Name", "Phone", "Paid Amount (₹)", "Payment Date", "Items Bought", "Action"].map((header) => (
                <TableCell
                  key={header}
                  sx={{
                    fontWeight: 600,
                    color: "#333",
                    textAlign: "center",
                  }}
                >
                  {header}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>

          <TableBody>
            {bills.map((bill, index) => (
              <TableRow
                key={bill.prescriptionId}
                sx={{
                  backgroundColor: index % 2 === 0 ? "#fafafa" : "#ffffff",
                  "&:hover": { backgroundColor: "#e3f2fd" },
                }}
              >
                <TableCell align="center">{bill.patientRegId}</TableCell>
                <TableCell align="center">{bill.patientName}</TableCell>
                <TableCell align="center">{bill.patientPhone}</TableCell>
                <TableCell align="center">{bill.totalAmount}</TableCell>
                <TableCell align="center">
                  {bill.paymentDate ? new Date(bill.paymentDate).toLocaleString() : "N/A"}
                </TableCell>
                <TableCell align="center">
                  {bill.medicines && bill.medicines.length > 0
                    ? bill.medicines.map((med) => med.name).join(", ")
                    : "N/A"}
                  {bill.otherMedicines && `, ${bill.otherMedicines}`}
                </TableCell>
                <TableCell align="center">
                  <Button sx={{backgroundColor:"#445debff", color:"white"}}
                    variant="outlined"
                    size="small"
                    onClick={() => setSelectedPrescriptionId(bill.prescriptionId)}
                  >
                    View Bill
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <Button
        variant="outlined"
        color="primary"
        sx={{ mt: 3 }}
        onClick={() => navigate(-1)}
      >
        Go Back
      </Button>
    </Box>
  );
};

export default PharBillingTable;
