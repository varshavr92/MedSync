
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
import AppointmentBill from "./AppointmentBill";
import { useNavigate } from "react-router-dom";

const ReceptionistBilling = () => {
  const [bills, setBills] = useState([]);
  const [selectedAppointmentId, setSelectedAppointmentId] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchBillingData = async () => {
      try {
        const res = await axios.get("http://localhost:5000/appointments/billing");
        setBills(res.data);
      } catch (err) {
        console.error("Error fetching billing data:", err);
      }
    };
    fetchBillingData();
  }, []);

  // If an appointment is selected, show its bill
  if (selectedAppointmentId) {
    return (
      <Box sx={{ p: { xs: 2, sm: 4 } }}>
        <Button
          variant="contained"
          onClick={() => setSelectedAppointmentId(null)}
          sx={{ mb: 3, bgcolor: "#1976d2", "&:hover": { bgcolor: "#1565c0" } }}
        >
          ⬅ Back to Billing List
        </Button>
        <AppointmentBill appointmentId={selectedAppointmentId} />
      </Box>
    );
  }

  return (
    <Box sx={{ p: { xs: 2, sm: 4 } }}>
      <Typography
        variant="h4"
        align="center"
        gutterBottom
        sx={{ color: "#1976d2", fontWeight: 600, mb: 4 }}
      >
        Appointment Billing
      </Typography>

      <TableContainer
        component={Paper}
        sx={{
          boxShadow: 4,
          borderRadius: 2,
          overflowX: "auto",
        }}
      >
        <Table>
          <TableHead sx={{ bgcolor: "#e3f2fd" }}>
            <TableRow>
              {["Patient ID", "Name", "Booked Date", "Doctor", "Paid Amount (₹)", "Payment Date", "Action"].map(
                (header) => (
                  <TableCell
                    key={header}
                    sx={{ fontWeight: 600, color: "#1976d2", textAlign: "center" }}
                  >
                    {header}
                  </TableCell>
                )
              )}
            </TableRow>
          </TableHead>

          <TableBody>
            {bills.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7} align="center">
                  No billing records available.
                </TableCell>
              </TableRow>
            ) : (
              bills.map((bill) => (
                <TableRow
                  key={bill._id}
                  sx={{
                    "&:hover": { bgcolor: "#f1f8e9", transform: "scale(1.01)" },
                    // transition: "all 0.2s ease-in-out",
                  }}
                >
                  <TableCell align="center">{bill.patientRegId}</TableCell>
                  <TableCell align="center">{bill.patientName}</TableCell>
                  <TableCell align="center">
                    {bill.bookedDate
                      ? new Date(bill.bookedDate).toLocaleDateString()
                      : "N/A"}
                  </TableCell>
                  <TableCell align="center">{bill.doctorName}</TableCell>
                  <TableCell align="center">{bill.amountPaid || 0}</TableCell>
                  <TableCell align="center">
                    {bill.paymentDate
                      ? new Date(bill.paymentDate).toLocaleString()
                      : "N/A"}
                  </TableCell>
                  <TableCell align="center">
                    <Button
                      variant="outlined"
                      onClick={() => setSelectedAppointmentId(bill.appointmentId)}
                      sx={{
                        textTransform: "none",
                        color: "#d8dbdfff",
                        backgroundColor: "#1976d2",
                        // "&:hover": { bgcolor: "#e3f2fd", borderColor: "#1565c0" },
                      }}
                    >
                      View Bill
                    </Button>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </TableContainer>

      <Box sx={{ textAlign: "center", mt: 3 }}>
        <Button
          variant="outlined"
          onClick={() => navigate(-1)}
          sx={{
            textTransform: "none",
            color: "#1976d2",
            borderColor: "#1976d2",
            "&:hover": { bgcolor: "#e3f2fd", borderColor: "#1565c0" },
          }}
        >
          Go Back
        </Button>
      </Box>
    </Box>
  );
};

export default ReceptionistBilling;
