


import React, { useEffect, useState } from "react";
import axios from "axios";
import { Container, Typography, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Button, Box } from "@mui/material";
import { useNavigate } from "react-router-dom";

const PrescriptionHistory = () => {
  const doctorId = localStorage.getItem("doctorId");
  const [history, setHistory] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchHistory = async () => {
      if (!doctorId) return;
      try {
        const res = await axios.get(`http://localhost:5000/prescriptions/doctor/${doctorId}`);
        setHistory(Array.isArray(res.data) ? res.data : []);
      } catch (err) {
        console.error("Error fetching prescription history:", err);
      }
    };
    fetchHistory();
  }, [doctorId]);

  return (
    <Container maxWidth="lg" sx={{ mt: 5 }}>
      <Typography variant="h4" gutterBottom fontWeight="bold" color="primary">
        Consultation History
      </Typography>
      <TableContainer component={Paper} elevation={3}>
        <Table>
          <TableHead>
            <TableRow sx={{ backgroundColor: "#f0f4f7" }}>
              <TableCell><b>Patient</b></TableCell>
              {/* <TableCell><b>Date</b></TableCell> */}
              {/* <TableCell><b>Symptoms</b></TableCell> */}
              {/* <TableCell><b>Diagnosis</b></TableCell> */}
              <TableCell><b>Medicines</b></TableCell>
              <TableCell><b>Other Medicines</b></TableCell>
              <TableCell><b>Lab Tests</b></TableCell>
              <TableCell><b>Other Tests</b></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {history.length > 0 ? (
              history.map((h) => (
                <TableRow key={h._id} hover>
                  <TableCell>{h.patientId?.name}</TableCell>
                  {/* <TableCell>{new Date(h.createdAt).toLocaleString()}</TableCell> */}
                  {/* <TableCell>{h.symptoms}</TableCell> */}
                  {/* <TableCell>{h.diagnosis}</TableCell> */}

                  {/* Medicines */}
                  <TableCell>
                    {Array.isArray(h.medicines) && h.medicines.length > 0 ? (
                      <Box>
                        {h.medicines.map((m, i) => (
                          <div key={i}>{m.name} — {m.quantity}</div>
                        ))}
                      </Box>
                    ) : (<div>—</div>)}
                  </TableCell>

                  <TableCell>{h.otherMedicines || "—"}</TableCell>

                 
                                        <TableCell>
                        {Array.isArray(h.labTests) && h.labTests.length > 0 ? (
                          <Box>
                            {h.labTests.map((t, i) => (
                              <div key={i}>{t.testName} — ₹{t.price}</div>
                            ))}
                          </Box>
                        ) : (<div>—</div>)}
                      </TableCell>


                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={7} align="center">No consultation history yet.</TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>
      <Button variant="outlined" sx={{ mt: 2 }} onClick={() => navigate(-1)}>Go Back</Button>
    </Container>
  );
};

export default PrescriptionHistory;
