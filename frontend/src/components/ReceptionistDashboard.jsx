import React from "react";
import { useNavigate } from "react-router-dom";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import Footer from "./Footer"; 
import { PersonAdd, PeopleAlt, EventAvailable, Receipt } from "@mui/icons-material"; // ✅ icons

const ReceptionistDashboard = () => {
  const navigate = useNavigate();

  return (
    <Box sx={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
      {/* Main Content */}
      <Box
        sx={{
          flexGrow: 1,
          py: 8,
          px: 3,
        //   background: "linear-gradient(135deg, #f5f7fa, #e3f2fd)",
        }}
      >
        <Typography
          variant="h3"
          align="center"
          sx={{
            fontWeight: 550,
            color: "#1976d2",
            mb: 6,
            letterSpacing: 1,
            textTransform: "uppercase",
          }}
        >
          Receptionist Dashboard
        </Typography>

        {/* Cards Grid */}
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              sm: "1fr 1fr",
              md: "1fr 1fr 1fr 1fr",
            },
            gap: 4,
            justifyContent: "center",
            alignItems: "center",
            maxWidth: "1200px",
            margin: "0 auto",
          }}
        >
          {/* ADD PATIENTS */}
          <Card
            sx={{
              maxWidth: 345,
              cursor: "pointer",
              boxShadow: 6,
              borderRadius: 4,
              textAlign: "center",
              transition: "transform 0.3s, box-shadow 0.3s",
              "&:hover": {
                transform: "translateY(-8px) scale(1.05)",
                boxShadow: 12,
                background: "linear-gradient(135deg, #bbdefb, #e3f2fd)",
              },
            }}
            onClick={() => navigate("/add-patient")}
          >
            <CardContent>
              <PersonAdd sx={{ fontSize: 60, color: "#1976d2", mb: 2 }} />
              <Typography
                gutterBottom
                variant="h5"
                sx={{ fontWeight: 600, color: "#0d47a1" }}
              >
                Add Patients
              </Typography>
              <Typography variant="body2" sx={{ color: "text.secondary" }}>
                Register new patients and manage their details.
              </Typography>
            </CardContent>
          </Card>

          {/* VIEW PATIENTS */}
          <Card
            sx={{
              maxWidth: 345,
              cursor: "pointer",
              boxShadow: 6,
              borderRadius: 4,
              textAlign: "center",
              transition: "transform 0.3s, box-shadow 0.3s",
              "&:hover": {
                transform: "translateY(-8px) scale(1.05)",
                boxShadow: 12,
                background: "linear-gradient(135deg, #c5cae9, #e8eaf6)",
              },
            }}
            onClick={() => navigate("/all")}
          >
            <CardContent>
              <PeopleAlt sx={{ fontSize: 60, color: "#1976d2", mb: 2 }} />
              <Typography
                gutterBottom
                variant="h5"
                sx={{ fontWeight: 600, color: "#0d47a1" }}
              >
                View Patients
              </Typography>
              <Typography variant="body2" sx={{ color: "text.secondary" }}>
                View, update, and manage patient records.
              </Typography>
            </CardContent>
          </Card>

          {/* BOOK APPOINTMENTS */}
          <Card
            sx={{
              maxWidth: 345,
              cursor: "pointer",
              boxShadow: 6,
              borderRadius: 4,
              textAlign: "center",
              transition: "transform 0.3s, box-shadow 0.3s",
              "&:hover": {
                transform: "translateY(-8px) scale(1.05)",
                boxShadow: 12,
                background: "linear-gradient(135deg, #c8e6c9, #f1f8e9)",
              },
            }}
            onClick={() => navigate("/book-appointment")}
          >
            <CardContent>
              <EventAvailable sx={{ fontSize: 60, color: "#1976d2", mb: 2 }} />
              <Typography
                gutterBottom
                variant="h5"
                sx={{ fontWeight: 600, color: "#0d47a1" }}
              >
                Book Appointments
              </Typography>
              <Typography variant="body2" sx={{ color: "text.secondary" }}>
                Schedule and manage doctor appointments.
              </Typography>
            </CardContent>
          </Card>

          {/* BILLING */}
          <Card
            sx={{
              maxWidth: 345,
              cursor: "pointer",
              boxShadow: 6,
              borderRadius: 4,
              textAlign: "center",
              transition: "transform 0.3s, box-shadow 0.3s",
              "&:hover": {
                transform: "translateY(-8px) scale(1.05)",
                boxShadow: 12,
                background: "linear-gradient(135deg, #ffe0b2, #fff3e0)",
              },
            }}
            onClick={() => navigate("/receptionist/billing")}
          >
            <CardContent>
              <Receipt sx={{ fontSize: 60, color: "#1976d2", mb: 2 }} />
              <Typography
                gutterBottom
                variant="h5"
                sx={{ fontWeight: 600, color: "#0d47a1" }}
              >
                Billing
              </Typography>
              <Typography variant="body2" sx={{ color: "text.secondary" }}>
                Generate and manage billing records easily.
              </Typography>
            </CardContent>
          </Card>
        </Box>
      </Box>

      {/* Footer */}
      <Footer />
    </Box>
  );
};

export default ReceptionistDashboard;
