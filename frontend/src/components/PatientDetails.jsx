

import React, { useEffect, useState } from "react";
import axios from "axios";
import { useLocation, useNavigate } from "react-router-dom";
import Button from "@mui/material/Button";

const PatientDetails = () => {
  const location = useLocation();
  const editing = !!location.state?.patient;
  const navigate = useNavigate();

  const [patient, setPatient] = useState({
    name: "",
    dob: "",
    email: "",
    phone: "",
    address: "",
    date: "",
    bloodgrp: "",
  });

  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (editing) {
      const p = location.state.patient;
      const formatDate = (d) => {
        if (!d) return "";
        const dateObj = new Date(d);
        if (isNaN(dateObj)) return "";
        return dateObj.toISOString().split("T")[0];
      };
      setPatient({
        ...p,
        dob: formatDate(p.dob),
        date: formatDate(p.date),
      });
    } else {
      const today = new Date().toISOString().split("T")[0];
      setPatient((prev) => ({ ...prev, date: today }));
    }
  }, [editing, location.state]);

  // Input change handler
  const handleChange = (e) => {
    setPatient({ ...patient, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" }); // clear error on change
  };

  // Validation function
  const validate = () => {
    const newErrors = {};
    if (!patient.name.trim()) newErrors.name = "Name is required";
    else if (!/^[A-Za-z\s]+$/.test(patient.name))
      newErrors.name = "Name can only contain letters";

    if (!patient.dob) newErrors.dob = "DOB is required";
    else if (new Date(patient.dob) >= new Date())
      newErrors.dob = "DOB must be in the past";

    if (!patient.bloodgrp) newErrors.bloodgrp = "Blood group is required";
    else if (!/^(A|B|AB|O)[+-]$/.test(patient.bloodgrp))
      newErrors.bloodgrp = "Invalid blood group (e.g. A+, O-)";

    if (!patient.email) newErrors.email = "Email is required";
    else if (!/^\S+@\S+\.\S+$/.test(patient.email))
      newErrors.email = "Invalid email format";

    if (!patient.phone) newErrors.phone = "Phone number is required";
    else if (!/^\d{10}$/.test(patient.phone))
      newErrors.phone = "Phone must be 10 digits";

    if (!patient.address.trim()) newErrors.address = "Address is required";

    if (!patient.date) newErrors.date = "Date is required";
    else if (new Date(patient.date) > new Date())
      newErrors.date = "Date cannot be in the future";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return; // stop submission if invalid

    try {
      if (editing) {
        await axios.put(
          `http://localhost:5000/patients/${patient._id}`,
          patient
        );
        alert("Patient updated successfully");
      } else {
        await axios.post("http://localhost:5000/patients/add", patient);
        alert("Patient added successfully");
      }
      navigate("/receptionist-dashboard");
      setPatient({
        name: "",
        dob: "",
        email: "",
        phone: "",
        address: "",
        date: new Date().toISOString().split("T")[0],
        bloodgrp: "",
      });
    } catch (err) {
      setMessage(err.response?.data?.message || "Error adding patient");
    }
  };

  // Styles
  const containerStyle = {
    maxWidth: "650px",
    margin: "40px auto",
    padding: "30px",
    borderRadius: "12px",
    boxShadow: "0 6px 18px rgba(0,0,0,0.15)",
    background: "#ffffff",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  };

  const titleStyle = {
    textAlign: "center",
    marginBottom: "25px",
    fontSize: "26px",
    fontWeight: "600",
    color: "#1976d2",
  };

  const labelStyle = {
    display: "block",
    fontWeight: "600",
    marginBottom: "6px",
    marginTop: "12px",
    color: "#333",
  };

  const inputStyle = {
    width: "100%",
    padding: "10px 12px",
    marginBottom: "5px",
    borderRadius: "6px",
    border: "1px solid #ccc",
    fontSize: "15px",
    transition: "all 0.2s",
  };

  const errorStyle = {
    color: "red",
    marginBottom: "10px",
    fontSize: "13px",
  };

  const buttonStyle = {
    padding: "12px 25px",
    backgroundColor: "#1976d2",
    color: "#fff",
    fontWeight: "bold",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    transition: "background 0.3s",
  };

  const footerBtnStyle = {
    marginTop: "20px",
    display: "flex",
    justifyContent: "center",
  };

  return (
    <div style={containerStyle}>
      <h2 style={titleStyle}>
        {editing ? "Update Patient" : "Add Patient"}
      </h2>
      <form onSubmit={handleSubmit}>
        <label style={labelStyle}>Name:</label>
        <input
          type="text"
          name="name"
          value={patient.name}
          onChange={handleChange}
          style={inputStyle}
        />
        {errors.name && <div style={errorStyle}>{errors.name}</div>}

        <label style={labelStyle}>Date of Birth:</label>
        <input
          type="date"
          name="dob"
          value={patient.dob}
          onChange={handleChange}
          style={inputStyle}
        />
        {errors.dob && <div style={errorStyle}>{errors.dob}</div>}

        <label style={labelStyle}>Blood Group:</label>
        <input
          type="text"
          name="bloodgrp"
          value={patient.bloodgrp}
          onChange={handleChange}
          style={inputStyle}
          placeholder="Eg: A+, O-, AB+"
        />
        {errors.bloodgrp && <div style={errorStyle}>{errors.bloodgrp}</div>}

        <label style={labelStyle}>Email:</label>
        <input
          type="email"
          name="email"
          value={patient.email}
          onChange={handleChange}
          style={inputStyle}
        />
        {errors.email && <div style={errorStyle}>{errors.email}</div>}

        <label style={labelStyle}>Phone:</label>
        <input
          type="text"
          name="phone"
          value={patient.phone}
          onChange={handleChange}
          style={inputStyle}
          placeholder="10-digit number"
        />
        {errors.phone && <div style={errorStyle}>{errors.phone}</div>}

        <label style={labelStyle}>Address:</label>
        <textarea
          name="address"
          value={patient.address}
          onChange={handleChange}
          style={{ ...inputStyle, resize: "vertical", minHeight: "60px" }}
        />
        {errors.address && <div style={errorStyle}>{errors.address}</div>}

        <label style={labelStyle}>Date:</label>
        <input
          type="date"
          name="date"
          value={patient.date}
          onChange={handleChange}
          style={inputStyle}
        />
        {errors.date && <div style={errorStyle}>{errors.date}</div>}

        <div style={{ textAlign: "center", marginTop: "20px" }}>
          <button
            type="submit"
            style={buttonStyle}
            onMouseOver={(e) => (e.target.style.backgroundColor = "#1256a3")}
            onMouseOut={(e) => (e.target.style.backgroundColor = "#1976d2")}
          >
            {editing ? "Update Patient" : "Add Patient"}
          </button>
        </div>
      </form>
      {message && (
        <p style={{ marginTop: "15px", color: "green", textAlign: "center" }}>
          {message}
        </p>
      )}
      <div style={footerBtnStyle}>
        <Button
          variant="outlined"
          onClick={() => navigate("/receptionist-dashboard")}
        >
          Go Back
        </Button>
      </div>
    </div>
  );
};

export default PatientDetails;
