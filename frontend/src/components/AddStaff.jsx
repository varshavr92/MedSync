

import React, { useState, useEffect } from "react";
import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";
import MenuItem from "@mui/material/MenuItem";
import Button from "@mui/material/Button";
import InputAdornment from "@mui/material/InputAdornment";
import PersonIcon from "@mui/icons-material/Person";
import EmailIcon from "@mui/icons-material/Email";
import PhoneIcon from "@mui/icons-material/Phone";
import HomeIcon from "@mui/icons-material/Home";
import axios from "axios";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import IconButton from "@mui/material/IconButton";

import { useNavigate, useLocation } from "react-router-dom";




const genders = ["Male", "Female", "Others"];
const roles = ["Doctor", "Receptionist", "Admin", "Pharmacist", "Labtechnician"];


const AddStaff = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    role: "",
    specialization: "",
    gender: "",
    dob: "",
    password: "",
    confirmPassword: "",
  });

  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
const [showConfirmPassword, setShowConfirmPassword] = useState(false)

  const navigate = useNavigate();
  const location = useLocation();

  
useEffect(() => {
  if (location.state?.staff) {
    const staffData = location.state.staff;
    setForm({
      ...staffData,
      password: staffData.password || "",        // fill password
      confirmPassword: staffData.password || "" // fill confirm password
    });
  }
}, [location.state]);


  const validateField = (name, value) => {
    let error = "";

    switch (name) {
      case "name":
        if (!value) error = "Name is required";
        break;
      case "email":
        if (!value) error = "Email is required";
        else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value))
          error = "Enter a valid email";
        break;
      case "phone":
        if (!value) error = "Phone is required";
        else if (!/^\d{10}$/.test(value))
          error = "Enter a valid 10-digit phone number";
        break;
      case "address":
        if (!value) error = "Address is required";
        break;
      case "role":
        if (!value) error = "Role is required";
        break;
      case "specialization":
        if (form.role === "Doctor" && !value) error = "Specialization is required";
        break;
      case "gender":
        if (!value) error = "Gender is required";
        break;
      case "dob":
        if (!value) error = "Date of Birth is required";
        else {
          const dobDate = new Date(value);
          const age = new Date(Date.now() - dobDate.getTime()).getUTCFullYear() - 1970;
          if (age < 25) error = "Staff age must be at least 25 years";
        }
        break;
      case "password":
        if (!value) error = "Password is required";
        else if (value.length < 6) error = "Password must be at least 6 characters";
        break;
      case "confirmPassword":
        if (!value) error = "Confirm password is required";
        else if (value !== form.password) error = "Passwords do not match";
        break;
      default:
        break;
    }

    setErrors((prev) => ({ ...prev, [name]: error }));
    return error === "";
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    validateField(name, value);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validate all fields
    let isValid = true;
    Object.keys(form).forEach((field) => {
      if (!validateField(field, form[field])) isValid = false;
    });
    if (!isValid) return;

    try {
      const token = localStorage.getItem("token");
      if (location.state?.staff) {
        await axios.put(
          `http://localhost:5000/admin/update-staff/${location.state.staff._id}`,
          form,
          { headers: { Authorization: token } }
        );
        alert("Staff updated successfully!");
      } else {
        await axios.post("http://localhost:5000/admin/add-staff", form, {
          headers: { Authorization: token },
        });
        alert("Staff added successfully!");
      }
      navigate("/admin-dashboard");
    } catch (err) {
      setErrors({ submit: err.response?.data?.message || "Error saving staff" });
    }
  };

  return (
    <div
      style={{
        maxWidth: "600px",
        margin: "50px auto",
        padding: "30px",
        border: "1px solid #ccc",
        borderRadius: "10px",
        boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
        backgroundColor: "#fdfdfd",
      }}
    >
      <h2 style={{ textAlign: "center", marginBottom: "30px", color: "#1976d2" }}>
        {location.state?.staff ? "UPDATE STAFF" : "ADD STAFF"}
      </h2>

      <Box
        component="form"
        sx={{ "& > :not(style)": { m: 1, width: "100%" } }}
        noValidate
        autoComplete="off"
        onSubmit={handleSubmit}
      >
        <TextField
          name="name"
          label="Name"
          variant="outlined"
          fullWidth
          value={form.name}
          onChange={handleChange}
          error={!!errors.name}
          helperText={errors.name}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <PersonIcon color="action" />
              </InputAdornment>
            ),
          }}
        />
        <TextField
          name="email"
          label="Email"
          variant="outlined"
          fullWidth
          value={form.email}
          onChange={handleChange}
          error={!!errors.email}
          helperText={errors.email}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <EmailIcon color="action" />
              </InputAdornment>
            ),
          }}
        />
        <TextField
          name="phone"
          label="Phone Number"
          variant="outlined"
          fullWidth
          value={form.phone}
          onChange={handleChange}
          error={!!errors.phone}
          helperText={errors.phone}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <PhoneIcon color="action" />
              </InputAdornment>
            ),
          }}
        />
        <TextField
          name="address"
          label="Address"
          variant="outlined"
          fullWidth
          value={form.address}
          onChange={handleChange}
          error={!!errors.address}
          helperText={errors.address}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <HomeIcon color="action" />
              </InputAdornment>
            ),
          }}
        />

        <TextField
          name="role"
          select
          label="Role"
          value={form.role}
          onChange={handleChange}
          variant="outlined"
          fullWidth
          error={!!errors.role}
          helperText={errors.role}
          sx={{ mt: 1 }}
        >
          {roles.map((option) => (
            <MenuItem key={option} value={option}>
              {option}
            </MenuItem>
          ))}
        </TextField>

        {form.role === "Doctor" && (
          <TextField
            name="specialization"
            label="Specialization"
            variant="outlined"
            fullWidth
            value={form.specialization}
            onChange={handleChange}
            error={!!errors.specialization}
            helperText={errors.specialization}
          />
        )}

        <TextField
          name="gender"
          select
          label="Gender"
          value={form.gender}
          onChange={handleChange}
          variant="outlined"
          fullWidth
          error={!!errors.gender}
          helperText={errors.gender}
          sx={{ mt: 1 }}
        >
          {genders.map((option) => (
            <MenuItem key={option} value={option}>
              {option}
            </MenuItem>
          ))}
        </TextField>

        <TextField
          name="dob"
          label="Date of Birth"
          type="date"
          InputLabelProps={{ shrink: true }}
          variant="outlined"
          fullWidth
          value={form.dob}
          onChange={handleChange}
          error={!!errors.dob}
          helperText={errors.dob}
        />

        {/* <TextField
          name="password"
          label="Password"
          type="password"
          variant="outlined"
          fullWidth
          value={form.password}
          onChange={handleChange}
          error={!!errors.password}
          helperText={errors.password}
        /> */}
        <TextField
        name="password"
        label="Password"
        type={showPassword ? "text" : "password"}
        variant="standard"
        fullWidth
        value={form.plainPassword}
        onChange={handleChange}
        error={!!errors.plainPassword}
        helperText={errors.plainPassword}
        InputProps={{
          endAdornment: (
            <InputAdornment position="end">
              <IconButton
                onClick={() => setShowPassword(!showPassword)}
                edge="end"
              >
                {showPassword ? <VisibilityOff /> : <Visibility />}
              </IconButton>
            </InputAdornment>
    ),
  }}
/>

        
        <TextField
          name="confirmPassword"
          label="Confirm Password"
          type={showConfirmPassword ? "text" : "password"}
          variant="standard"
          fullWidth
          value={form.plainPassword}
          onChange={handleChange}
          error={!!errors.plainPassword}
          helperText={errors.plainPassword}
          InputProps={{
            endAdornment: (
              <InputAdornment position="end">
                <IconButton
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  edge="end"
                >
                  {showConfirmPassword ? <VisibilityOff /> : <Visibility />}
                </IconButton>
              </InputAdornment>
            ),
          }}
/>


        {errors.submit && <p style={{ color: "red", textAlign: "center" }}>{errors.submit}</p>}

        <Button
          type="submit"
          variant="contained"
          color="primary"
          sx={{ mt: 3, width: "100%", padding: "12px", fontSize: "16px" }}
        >
          {location.state?.staff ? "Update" : "Submit"}
        </Button>
      </Box>

      <Button
        variant="outlined"
        sx={{ mt: 2, width: "100%", padding: "10px", fontSize: "15px" }}
        onClick={() => navigate('/admin-dashboard')}
      >
        Go Back
      </Button>
    </div>
  );
};

export default AddStaff
