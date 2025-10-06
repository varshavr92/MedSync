


import React from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent, Typography } from "@mui/material";
import {  Visibility, Description, ReceiptLong } from "@mui/icons-material";
import AddCircleOutlineIcon from "@mui/icons-material/AddCircleOutline" // ✅ icons

const LabTechnician = () => {
  const navigate = useNavigate();
  return (
    <div style={{ minHeight: "100vh", padding: "60px 20px"}}>
      <Typography
        variant="h3"
        align="center"
        sx={{ fontWeight: 700, color: "#1976d2", mb: 6, letterSpacing: 2 }}
      >
        Lab Technician Dashboard
      </Typography>

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "50px",
        }}
      >
        {/* Add Test */}
        <Card
          sx={{
            width: 250,
            cursor: "pointer",
            boxShadow: 6,
            borderRadius: 4,
            transition: "0.3s",
            "&:hover": { transform: "scale(1.05)", boxShadow: 12, background: "#e3f2fd" },
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            p: 3,
          }}
          onClick={() => navigate("/addtest")}
        >
          <AddCircleOutlineIcon sx={{ fontSize: 50, color: "#1976d2", mb: 1 }} />
          <Typography variant="h6" sx={{ fontWeight: 600, color: "#1976d2" }}>
            ADD TEST
          </Typography>
        </Card>

        {/* View Tests */}
        <Card
          sx={{
            width: 250,
            cursor: "pointer",
            boxShadow: 6,
            borderRadius: 4,
            transition: "0.3s",
            "&:hover": { transform: "scale(1.05)", boxShadow: 12, background: "#e3f2fd" },
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            p: 3,
          }}
          onClick={() => navigate("/viewtest")}
        >
          <Visibility sx={{ fontSize: 50, color: "#1976d2", mb: 1 }} />
          <Typography variant="h6" sx={{ fontWeight: 600, color: "#1976d2" }}>
            VIEW TESTS
          </Typography>
        </Card>

        {/* Doctor Prescription */}
        <Card
          sx={{
            width: 250,
            cursor: "pointer",
            boxShadow: 6,
            borderRadius: 4,
            transition: "0.3s",
            "&:hover": { transform: "scale(1.05)", boxShadow: 12, background: "#e3f2fd" },
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            p: 3,
          }}
          onClick={() => navigate("/labprescriptions")}
        >
          <Description sx={{ fontSize: 50, color: "#1976d2", mb: 1 }} />
          <Typography variant="h6" sx={{ fontWeight: 600, color: "#1976d2" }}>
            DOCTOR PRESCRIPTION
          </Typography>
        </Card>

        {/* Billing */}
        <Card
          sx={{
            width: 250,
            cursor: "pointer",
            boxShadow: 6,
            borderRadius: 4,
            transition: "0.3s",
            "&:hover": { transform: "scale(1.05)", boxShadow: 12, background: "#e3f2fd" },
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            p: 3,
          }}
          onClick={() => navigate("/lab-test-billing")}
        >
          <ReceiptLong sx={{ fontSize: 50, color: "#1976d2", mb: 1 }} /> {/* ✅ billing icon */}
          <Typography variant="h6" sx={{ fontWeight: 600, color: "#1976d2" }}>
            BILLING
          </Typography>
        </Card>
      </div>
    </div>
  );
};

export default LabTechnician;
