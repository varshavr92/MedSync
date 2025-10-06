



import React, { useState, useEffect } from "react";
import { TextField, Button, Paper, Typography, Box, MenuItem } from "@mui/material";
import axios from "axios";
import { useNavigate, useLocation } from "react-router-dom";

const AddMedicine = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const editing = !!location.state?.medicine; // ✅ check if editing
  const [medicine, setMedicine] = useState({
    name: "",
    category: "",
    dosage: "",
    quantity: "",
    price: "",
    expiryDate: "",
    status: "available",
  });

  useEffect(() => {
    if (editing) {
      setMedicine(location.state.medicine); // ✅ preload values
    }
  }, [editing, location.state]);

  const categories = ["Tablet", "Syrup", "Injection", "Capsule", "Ointment", "Other"];
  const statuses = ["Available", "Out of Stock"];

  const handleChange = (e) => {
    setMedicine({ ...medicine, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editing) {
        // ✅ Update request
        await axios.put(`http://localhost:5000/api/medicines/${medicine._id}`, medicine);
        alert("✅ Medicine updated successfully");
      } else {
        // ✅ Add request
        await axios.post("http://localhost:5000/api/medicines/add", medicine);
        alert("✅ Medicine added successfully");
      }
      navigate("/pharmacist/viewstock");
    } catch (err) {
      console.error(err);
      alert("❌ Failed to save medicine");
    }
  };

  return (
    <Paper sx={{ p: 3, maxWidth: 600, mx: "auto", mt: 4 }}>
      <Typography variant="h5" gutterBottom style={{color:"#1976d2",marginLeft:"40%"}}>
        {editing ? "Update Medicine" : "Add Medicine"}
      </Typography>
      <Box component="form" onSubmit={handleSubmit} sx={{ display: "grid", gap: 2 }}>
        <TextField
          name="name"
          label="Medicine Name"
          value={medicine.name}
          onChange={handleChange}
          required
        />
        <TextField
          name="category"
          label="Category"
          select
          value={medicine.category}
          onChange={handleChange}
          required
        >
          {categories.map((cat) => (
            <MenuItem key={cat} value={cat}>
              {cat}
            </MenuItem>
          ))}
        </TextField>
        <TextField
          name="dosage"
          label="Dosage (e.g., 500mg, 10ml)"
          value={medicine.dosage}
          onChange={handleChange}
        />
        <TextField
          name="quantity"
          label="Quantity"
          type="number"
          value={medicine.quantity}
          onChange={handleChange}
          required
        />
        <TextField
          name="price"
          label="Price"
          type="number"
          value={medicine.price}
          onChange={handleChange}
          required
        />
        <TextField
          name="expiryDate"
          label="Expiry Date"
          type="date"
          InputLabelProps={{ shrink: true }}
          value={medicine.expiryDate ? medicine.expiryDate.substring(0, 10) : ""}
          onChange={handleChange}
          required
        />
        {/* <TextField
          name="status"
          label="Status"
          select
          value={medicine.status}
          onChange={handleChange}
          required
        >
          {statuses.map((st) => (
            <MenuItem key={st} value={st}>
              {st}
            </MenuItem>
          ))}
        </TextField> */}


        <TextField
  select
  label="Status"
  name="status"
  value={medicine.status}
  onChange={(e) => setMedicine({ ...medicine, status: e.target.value })}
  SelectProps={{ native: true }}
  fullWidth
>
  <option value="available">Available</option>
  <option value="out-of-stock">Out of Stock</option>
  <option value="unavailable">Unavailable</option>
</TextField>

        <Button type="submit" variant="contained" color="primary">
          {editing ? "Update Medicine" : "Add Medicine"}
        </Button>
      </Box>
      <Button
        variant="outlined"
        style={{ marginTop: "10%" }}
        onClick={() => navigate("/pharmacist-dashboard")}
      >
        Go Back
      </Button>
    </Paper>
  );
};

export default AddMedicine;
