
// import React, { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import axios from "axios";
// import { Card, Typography, CircularProgress, Alert } from "@mui/material";

// const LabPrescriptions = () => {
//   const [prescriptions, setPrescriptions] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const navigate = useNavigate();

//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         const res = await axios.get("http://localhost:5000/prescriptions/lab"); // adjust URL if using proxy
//         console.log("Fetched prescriptions:", res.data);
//         setPrescriptions(Array.isArray(res.data) ? res.data : []);
//       } catch (err) {
//         console.error("Error fetching prescriptions:", err);
//         setError("Failed to fetch prescriptions");
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchData();
//   }, []);

//   if (loading) return <CircularProgress />;
//   if (error) return <Alert severity="error">{error}</Alert>;

//   return (
//     <div style={{ padding: "30px" }}>
//       <Typography variant="h4" gutterBottom>
//         Lab Prescriptions
//       </Typography>
//       <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
//         {prescriptions.length > 0 ? (
//           prescriptions.map((p) => (
//             <Card
//               key={p.prescriptionId}
//               sx={{
//                 width: 250,
//                 padding: 2,
//                 cursor: p.dispensed ? "not-allowed" : "pointer",
//                 opacity: p.dispensed ? 0.5 : 1,
//               }}
//               onClick={() =>
//                 !p.dispensed && navigate(`/lab-prescription/${p.prescriptionId}`)
//               }
//             >
//               <Typography>
//                 <strong>Patient ID:</strong> {p.patientRegId || "N/A"}
//               </Typography>
//               <Typography>
//                 <strong>Name:</strong> {p.patientName || "N/A"}
//               </Typography>
//               <Typography>
//                 <strong>Tests:</strong>{" "}
//                 {Array.isArray(p.labTests) && p.labTests.length > 0
//                   ? p.labTests.map((t) => t.testName).join(", ")
//                   : "No tests"}
//               </Typography>
//             </Card>
//           ))
//         ) : (
//           <Typography>No prescriptions found</Typography>
//         )}
//       </div>
//     </div>
//   );
// };

// export default LabPrescriptions;
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { Card, Typography, CircularProgress, Alert, Box, Button } from "@mui/material";

const LabPrescriptions = () => {
  const [prescriptions, setPrescriptions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get("http://localhost:5000/prescriptions/lab");
        console.log("Fetched prescriptions:", res.data);
        setPrescriptions(Array.isArray(res.data) ? res.data : []);
      } catch (err) {
        console.error("Error fetching prescriptions:", err);
        setError("Failed to fetch prescriptions");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading)
    return (
      <Box sx={{ display: "flex", justifyContent: "center", mt: 10 }}>
        <CircularProgress />
      </Box>
    );

  if (error)
    return (
      <Box sx={{ mt: 4, mx: "auto", width: "80%" }}>
        <Alert severity="error">{error}</Alert>
      </Box>
    );

  return (
    <Box sx={{ p: 4, minHeight: "100vh" }}>
      <Typography
        variant="h4"
        gutterBottom
        sx={{ textAlign: "center", color: "#1976d2", mb: 4 }}
      >
        Lab Prescriptions
      </Typography>

      {prescriptions.length === 0 ? (
        <Typography align="center" sx={{ mt: 4, fontSize: 18 }}>
          No prescriptions found
        </Typography>
      ) : (
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              sm: "1fr 1fr",
              md: "1fr 1fr 1fr",
              lg: "1fr 1fr 1fr 1fr",
            },
            gap: 3,
          }}
        >
          {prescriptions.map((p) => (
            <Card
              key={p.prescriptionId}
              sx={{
                p: 2,
                cursor: p.dispensed ? "not-allowed" : "pointer",
                opacity: p.dispensed ? 0.5 : 1,
                transition: "0.3s",
                "&:hover": {
                  transform: p.dispensed ? "none" : "scale(1.03)",
                  boxShadow: p.dispensed ? "none" : 6,
                },
              }}
              onClick={() =>
                !p.dispensed && navigate(`/lab-prescription/${p.prescriptionId}`)
              }
            >
              <Typography variant="subtitle2" color="textSecondary">
                Patient ID: {p.patientRegId || "N/A"}
              </Typography>
              <Typography variant="h6" sx={{ mt: 1 }}>
                {p.patientName || "N/A"}
              </Typography>
              <Typography variant="body2" sx={{ mt: 1 }}>
                <strong>Tests:</strong>{" "}
                {Array.isArray(p.labTests) && p.labTests.length > 0
                  ? p.labTests.map((t) => t.testName).join(", ")
                  : "No tests"}
              </Typography>
              {p.dispensed && (
                <Typography
                  variant="caption"
                  color="error"
                  sx={{ mt: 1, display: "block" }}
                >
                  Already Dispensed
                </Typography>
              )}
            </Card>
          ))}
        </Box>
      )}
      <Button
          variant="outlined"
          sx={{ mt: 3 }}
          onClick={() => navigate(-1)}
        >
          Go Back
        </Button>
    </Box>
  );
};

export default LabPrescriptions;
