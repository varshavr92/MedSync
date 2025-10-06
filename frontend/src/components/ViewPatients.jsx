


import React, { useEffect, useState } from "react";
import axios from "axios";
import Button from "@mui/material/Button";
import { useNavigate } from "react-router-dom";

const ViewPatients = () => {
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchPatients = async () => {
      try {
        const res = await axios.get("http://localhost:5000/patients/all");
        setPatients(res.data);
        setLoading(false);
      } catch (err) {
        setError("Failed to fetch patients");
        setLoading(false);
      }
    };
    fetchPatients();
  }, []);

  const deletePatient = async (id) => {
    if (!window.confirm("Are you sure you want to delete this patient?")) return;
    try {
      const token = localStorage.getItem("token");
      const res = await axios.delete(`http://localhost:5000/patients/${id}`, {
        headers: { Authorization: token },
      });

      alert(res.data.message);
      setPatients((prev) => prev.filter((p) => p._id !== id)); // remove locally
    } catch (err) {
      alert("Failed to delete patient");
    }
  };

  if (loading) return <p>Loading patients...</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;

  // ---------- STYLES ----------
  const containerStyle = {
    maxWidth: "1200px",
    margin: "40px auto",
    padding: "20px",
    background: "#fff",
    borderRadius: "12px",
    boxShadow: "0 6px 16px rgba(0,0,0,0.1)",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  };

  const headingStyle = {
    textAlign: "center",
    marginBottom: "25px",
    fontSize: "35px",
    fontWeight: "650",
    color: "#1976d2",
  };

  const tableStyle = {
    width: "100%",
    borderCollapse: "collapse",
    marginBottom: "20px",
  };

  const thStyle = {
    background: "#1976d2",
    color: "white",
    padding: "12px",
    textAlign: "center",
    fontSize: "15px",
  };

  const tdStyle = {
    padding: "12px",
    borderBottom: "1px solid #ddd",
    textAlign: "center",
    fontSize: "14px",
    color: "#333",
  };

  const rowHover = {
    cursor: "pointer",
    transition: "background 0.2s",
  };

  const stripedRow = (index) => ({
    backgroundColor: index % 2 === 0 ? "#fafafa" : "white",
  });

  const updateBtnStyle = {
    backgroundColor: "#4563ddff",
    color: "white",
    fontWeight: "bold",
    padding: "6px 14px",
    borderRadius: "6px",
    marginRight: "6px",
  };

  const deleteBtnStyle = {
    backgroundColor: "#f44336",
    color: "white",
    fontWeight: "bold",
    padding: "6px 14px",
    borderRadius: "6px",
  };

  // ---------- JSX ----------
  return (
    <div style={containerStyle}>
      <h2 style={headingStyle}>Patient List</h2>
      {patients.length === 0 ? (
        <p style={{ textAlign: "center", color: "#888" }}>No patients found</p>
      ) : (
        <table style={tableStyle}>
          <thead>
            <tr>
              <th style={thStyle}>Reg ID</th>
              <th style={thStyle}>Name</th>
              <th style={thStyle}>Date of Birth</th>
              <th style={thStyle}>Blood Group</th>
              <th style={thStyle}>Email</th>
              <th style={thStyle}>Phone</th>
              <th style={thStyle}>Address</th>
              <th style={thStyle}>Registered Date</th>
              <th style={thStyle}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {patients.map((p, index) => (
              <tr
                key={p._id}
                style={{ ...stripedRow(index), ...rowHover }}
                onMouseEnter={(e) => (e.currentTarget.style.background = "#f1f7ff")}
                onMouseLeave={(e) =>
                  (e.currentTarget.style.background =
                    index % 2 === 0 ? "#fafafa" : "white")
                }
              >
                <td style={tdStyle}>{p.regId}</td>
                <td style={tdStyle}>{p.name}</td>
                <td style={tdStyle}>
                  {new Date(p.dob).toLocaleDateString()}
                </td>
                <td style={tdStyle}>{p.bloodgrp}</td>
                <td style={tdStyle}>{p.email}</td>
                <td style={tdStyle}>{p.phone}</td>
                <td style={tdStyle}>{p.address}</td>
                <td style={tdStyle}>
                  {new Date(p.date).toLocaleDateString()}
                </td>
                <td style={tdStyle}>
                  <Button
                    style={updateBtnStyle}
                    onClick={() =>
                      navigate("/add-patient", { state: { patient: p } })
                    }
                  >
                    Update
                  </Button>
                  <Button
                    style={deleteBtnStyle}
                    onClick={() => deletePatient(p._id)}
                  >
                    Delete
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <div style={{ textAlign: "center" }}>
        <Button
          variant="outlined"
          sx={{ mt: 3 }}
          onClick={() => navigate("/receptionist-dashboard")}
        >
          Go Back
        </Button>
      </div>
    </div>
  );
};

export default ViewPatients;
