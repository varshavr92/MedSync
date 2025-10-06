
import React, { useState, useEffect } from "react";
import axios from "axios";
import {
  Paper, Typography, Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
  CircularProgress, Box, Button, Switch
} from "@mui/material";
import { useNavigate } from "react-router-dom";

const ViewStock = () => {
  const [medicines, setMedicines] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const fetchMedicines = async () => {
    setLoading(true);
    try {
      const res = await axios.get("http://localhost:5000/api/medicines/all");
      setMedicines(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMedicines();
  }, []);

  const deleteMedicine = async (id) => {
    if (!window.confirm("Are you sure you want to delete this medicine?")) return;
    try {
      const res = await axios.delete(`http://localhost:5000/api/medicines/${id}`);
      alert(res.data.message || "Deleted");
      setMedicines(prev => prev.filter(m => m._id !== id));
    } catch (err) {
      alert("Failed to delete medicine");
    }
  };

  const toggleAvailability = async (med) => {
    try {
      const newStatus = med.status === "available" ? "unavailable" : "available";
      await axios.put(`http://localhost:5000/api/medicines/${med._id}`, { status: newStatus });
      fetchMedicines();
    } catch (err) {
      console.error(err);
      alert("Failed to update status");
    }
  };

  if (loading) return (
    <Box sx={{ display: "flex", justifyContent: "center", mt: 4 }}><CircularProgress /></Box>
  );

  return (
    <Paper sx={{ p: 3, mt: 4 }}>
      <Typography variant="h5" gutterBottom>Stock Overview</Typography>
      <TableContainer>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell><strong>Name</strong></TableCell>
              <TableCell><strong>Category</strong></TableCell>
              <TableCell><strong>Dosage</strong></TableCell>
              <TableCell><strong>Quantity</strong></TableCell>
              <TableCell><strong>Price</strong></TableCell>
              <TableCell><strong>Expiry Date</strong></TableCell>
              <TableCell><strong>Status</strong></TableCell>
              <TableCell><strong>Actions</strong></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {medicines.map((med) => (
              <TableRow key={med._id} sx={{
                backgroundColor: med.quantity === 0 ? "lightgreen" : "inherit"
              }}>
                <TableCell>{med.name}</TableCell>
                <TableCell>{med.category}</TableCell>
                <TableCell>{med.dosage}</TableCell>
                <TableCell>{med.quantity}</TableCell>
                <TableCell>{med.price}</TableCell>
                <TableCell>{med.expiryDate ? new Date(med.expiryDate).toLocaleDateString() : "-"}</TableCell>
                <TableCell>{med.status}</TableCell>
                <TableCell>
                  <Button
                    variant="contained"
                    sx={{ mr: 1 }}
                    onClick={() => navigate("/pharmacist/add-medicine", { state: { medicine: med } })}
                  >
                    Update
                  </Button>
                  <Button variant="contained" color="error" sx={{ mr: 1 }} onClick={() => deleteMedicine(med._id)}>
                    Delete
                    </Button>
                  <Button variant="outlined" onClick={() => toggleAvailability(med)}>
                    {med.status === "available" ? "Make Unavailable" : "Make Available"}
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
      <Button variant="outlined" sx={{ mt: 2 }} onClick={() => navigate("/pharmacist-dashboard")}>Go Back</Button>
    </Paper>
  );
};

export default ViewStock;
