



import React from "react";
import { useNavigate } from "react-router-dom";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import { Box } from "@mui/material";
import { GroupAdd, Visibility } from "@mui/icons-material"; // ✅ icons
import Footer from "./Footer";

const AdminDashboard = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col min-h-screen">
      {/* Main content */}
      <Box
        className="flex-grow"
        sx={{
          py: 8,
          px: 3,
          // background: "linear-gradient(135deg, #e3f2fd, #ffffff)",
        }}
      >
        <Typography
          variant="h3"
          align="center"
          sx={{
            fontWeight: 700,
            color: "#1976d2",
            mb: 6,
            letterSpacing: 1,
            textTransform: "uppercase",
          }}
        >
          Admin Dashboard
        </Typography>

        {/* Cards */}
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              sm: "1fr 1fr",
              md: "1fr 1fr 1fr",
            },
            gap: 4,
            justifyContent: "center",
            alignItems: "center",
            maxWidth: "1000px",
            margin: "0 auto",
            marginLeft:"25%"
          }}
        >
          {/* Add Staff */}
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
            onClick={() => navigate("/add-staff")}
          >
            <CardContent>
              <GroupAdd
                sx={{ fontSize: 60, color: "#1976d2", mb: 2 }}
              />
              <Typography
                gutterBottom
                variant="h5"
                sx={{ fontWeight: 600, color: "#0d47a1" }}
              >
                Add Staff
              </Typography>
              <Typography variant="body2" sx={{ color: "text.secondary" }}>
                Register new staff members and assign roles efficiently.
              </Typography>
            </CardContent>
          </Card>

          {/* View Staff */}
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
            onClick={() => navigate("/viewstaff")}
          >
            <CardContent>
              <Visibility sx={{ fontSize: 60, color: "#1976d2", mb: 2 }} />
              <Typography
                gutterBottom
                variant="h5"
                sx={{ fontWeight: 600, color: "#0d47a1" }}
              >
                View Staff
              </Typography>
              <Typography variant="body2" sx={{ color: "text.secondary" }}>
                View and manage all existing staff records easily.
              </Typography>
            </CardContent>
          </Card>
        </Box>
      </Box>

      {/* Footer always at bottom */}
      <Footer />
    </div>
  );
};

export default AdminDashboard;
