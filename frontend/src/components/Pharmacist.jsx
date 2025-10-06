


import React from "react";
import { useNavigate } from "react-router-dom";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import Footer from "./Footer";


import LocalPharmacyIcon from "@mui/icons-material/LocalPharmacy"; // Medicine
import Inventory2Icon from "@mui/icons-material/Inventory2"; // Stock
import ReceiptLongIcon from "@mui/icons-material/ReceiptLong"; // Billing
import DescriptionIcon from "@mui/icons-material/Description"; // Prescriptions

const Pharmacist = () => {
  const navigate = useNavigate();

  // Common style for cards
  const cardStyle = {
    width: 300,
    cursor: "pointer",
    boxShadow: 4,
    borderRadius: 3,
    textAlign: "center",
    transition: "transform 0.25s ease, box-shadow 0.25s ease",
    "&:hover": {
      transform: "translateY(-8px)",
      boxShadow: 10,
    },
  };

  // Common style for icons
  const iconStyle = { fontSize: 60, color: "#1976d2", marginBottom: "15px" };

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      {/* Main content */}
      <div className="flex-grow py-20">
        <Typography
          variant="h3"
          align="center"
          sx={{
            fontWeight: 700,
            color: "#1976d2",
            mb: 8,
            letterSpacing: 2,
            paddingTop:"2%"
          }}
        >
          Pharmacist Dashboard
        </Typography>

        <div
          style={{
            display: "flex",
            gap: "40px",
            flexWrap: "wrap",
            justifyContent: "center",
            alignItems: "center",
            padding: "0 20px",
          }}
        >
          {/* Medicine Inventory */}
          <Card sx={cardStyle} onClick={() => navigate("/pharmacist/add-medicine")}>
            <CardContent>
              <LocalPharmacyIcon sx={iconStyle} />
              <Typography gutterBottom variant="h5" sx={{ fontWeight: 600, color: "#1976d2" }}>
                MEDICINE INVENTORY
              </Typography>
            </CardContent>
          </Card>

          {/* Stock Overview */}
          <Card sx={cardStyle} onClick={() => navigate("/pharmacist/viewstock")}>
            <CardContent>
              <Inventory2Icon sx={iconStyle} />
              <Typography gutterBottom variant="h5" sx={{ fontWeight: 600, color: "#1976d2" }}>
                STOCK OVERVIEW
              </Typography>
            </CardContent>
          </Card>

          {/* Patient Billing */}
          <Card sx={cardStyle} onClick={() => navigate("/pharmacist-dashboard/billing")}>
            <CardContent>
              <ReceiptLongIcon sx={iconStyle} />
              <Typography gutterBottom variant="h5" sx={{ fontWeight: 600, color: "#1976d2" }}>
                PATIENT BILLING
              </Typography>
            </CardContent>
          </Card>

          {/* Doctor Prescriptions */}
          <Card sx={cardStyle} onClick={() => navigate("/doctor-prescriptions")}>
            <CardContent>
              <DescriptionIcon sx={iconStyle} />
              <Typography gutterBottom variant="h5" sx={{ fontWeight: 600, color: "#1976d2" }}>
                DOCTOR PRESCRIPTIONS
              </Typography>
            </CardContent>
          </Card>
        </div>
      </div>

      
      <Footer />
    </div>
  );
};

export default Pharmacist;
