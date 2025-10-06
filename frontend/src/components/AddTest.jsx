// import React, { useState } from "react";
// import {
//   Box,
//   Typography,
//   TextField,
//   Button,
//   Paper,
// } from "@mui/material";
// import axios from "axios";
// import { useNavigate } from "react-router-dom";
// import Footer from "./Footer";

// const AddTest = () => {
//   const [testName, setTestName] = useState("");
//   const [price, setPrice] = useState("");
//   const [sample, setSample] = useState("");
//   const navigate = useNavigate();

//   const handleAddTest = async () => {
//     if (!testName || !price || !sample) {
//       alert("All fields are required");
//       return;
//     }

//     try {
//       const res = await axios.post("http://localhost:5000/api/labtests/add", {
//         testName,
//         price: parseFloat(price),
//         sample,
//       });
//       alert(res.data.message);
//       setTestName("");
//       setPrice("");
//       setSample("");
//       navigate("/labtechnician-dashboard"); // redirect to view tests after adding
//     } catch (err) {
//       console.error(err);
//       alert("Failed to add test");
//     }
//   };

//   return (
//     <Box sx={{ p: 4, minHeight: "100vh" }}>
//       <Typography variant="h4" align="center" gutterBottom>
//         Add Lab Test
//       </Typography>

//       <Paper sx={{ p: 3, maxWidth: 500, mx: "auto" }}>
//         <TextField
//           label="Test Name"
//           fullWidth
//           sx={{ mb: 2 }}
//           value={testName}
//           onChange={(e) => setTestName(e.target.value)}
//         />
//         <TextField
//           label="Price"
//           type="number"
//           fullWidth
//           sx={{ mb: 2 }}
//           value={price}
//           onChange={(e) => setPrice(e.target.value)}
//         />
//         <TextField
//           label="Sample (e.g., Blood, Urine)"
//           fullWidth
//           sx={{ mb: 2 }}
//           value={sample}
//           onChange={(e) => setSample(e.target.value)}
//         />

//         <Button variant="contained" color="primary" onClick={handleAddTest}>
//           Add Test
//         </Button>
        
//       </Paper>
//       <Button variant="outlined" sx={{ mt: 6 ,ml:40}} onClick={() => navigate("/labtechnician-dashboard")}>Go Back</Button>

//       <Footer />
//     </Box>
//   );
// };

// export default AddTest;

// import React, { useState } from "react";
// import { Box, Typography, TextField, Button, Paper } from "@mui/material";
// import axios from "axios";
// import { useNavigate } from "react-router-dom";
// import Footer from "./Footer";

// const AddTest = () => {
//   const [testName, setTestName] = useState("");
//   const [price, setPrice] = useState("");
//   const [sample, setSample] = useState("");
//   const [errors, setErrors] = useState({});
//   const navigate = useNavigate();

//   const validate = () => {
//     const newErrors = {};
//     if (!testName || testName.trim().length < 2) newErrors.testName = "Test name must be at least 2 characters";
//     if (!price) newErrors.price = "Price is required";
//     else if (isNaN(price) || parseFloat(price) <= 0) newErrors.price = "Price must be a positive number";
//     if (!sample || sample.trim().length < 2) newErrors.sample = "Sample type is required";

//     setErrors(newErrors);
//     return Object.keys(newErrors).length === 0;
//   };

//   const handleAddTest = async () => {
//     if (!validate()) return;

//     try {
//       const res = await axios.post("http://localhost:5000/api/labtests/add", {
//         testName,
//         price: parseFloat(price),
//         sample,
//       });
//       alert(res.data.message || "Test added successfully");
//       setTestName("");
//       setPrice("");
//       setSample("");
//       setErrors({});
//       navigate("/labtechnician-dashboard");
//     } catch (err) {
//       console.error(err);
//       alert(err.response?.data?.message || "Failed to add test");
//     }
//   };

//   return (
//     <Box sx={{ p: 4, minHeight: "100vh" }}>
//       <Typography variant="h4" align="center" gutterBottom>
//         Add Lab Test
//       </Typography>

//       <Paper sx={{ p: 3, maxWidth: 500, mx: "auto" }}>
//         <TextField
//           label="Test Name"
//           fullWidth
//           sx={{ mb: 1 }}
//           value={testName}
//           onChange={(e) => setTestName(e.target.value)}
//           error={!!errors.testName}
//           helperText={errors.testName}
//         />
//         <TextField
//           label="Price"
//           type="number"
//           fullWidth
//           sx={{ mb: 1 }}
//           value={price}
//           onChange={(e) => setPrice(e.target.value)}
//           error={!!errors.price}
//           helperText={errors.price}
//         />
//         <TextField
//           label="Sample (e.g., Blood, Urine)"
//           fullWidth
//           sx={{ mb: 2 }}
//           value={sample}
//           onChange={(e) => setSample(e.target.value)}
//           error={!!errors.sample}
//           helperText={errors.sample}
//         />

//         <Button variant="contained" color="primary" fullWidth onClick={handleAddTest}>
//           Add Test
//         </Button>
//       </Paper>

//       <Button
//         variant="outlined"
//         sx={{ mt: 4, ml: "40%" }}
//         onClick={() => navigate("/labtechnician-dashboard")}
//       >
//         Go Back
//       </Button>

//       <Footer />
//     </Box>
//   );
// };

// export default AddTest;

import React, { useState } from "react";
import { Box, Typography, TextField, Button, Paper } from "@mui/material";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Footer from "./Footer";

const AddTest = () => {
  const [testName, setTestName] = useState("");
  const [price, setPrice] = useState("");
  const [sample, setSample] = useState("");
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  const validate = () => {
    const newErrors = {};
    if (!testName || testName.trim().length < 2)
      newErrors.testName = "Test name must be at least 2 characters";
    if (!price) newErrors.price = "Price is required";
    else if (isNaN(price) || parseFloat(price) <= 0)
      newErrors.price = "Price must be a positive number";
    if (!sample || sample.trim().length < 2)
      newErrors.sample = "Sample type is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleAddTest = async () => {
    if (!validate()) return;

    try {
      const res = await axios.post("http://localhost:5000/api/labtests/add", {
        testName,
        price: parseFloat(price),
        sample,
      });
      alert(res.data.message || "Test added successfully");
      setTestName("");
      setPrice("");
      setSample("");
      setErrors({});
      navigate("/labtechnician-dashboard");
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Failed to add test");
    }
  };

  return (
    <Box
      sx={{
        p: 4,
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        // backgroundColor: "#f5f5f5",
      }}
    >
      <Typography
        variant="h4"
        align="center"
        gutterBottom
        sx={{
          fontWeight: 700,
          color: "#1976d2",
          mb: 4,
          letterSpacing: 1.5,
        }}
      >
        Add Lab Test
      </Typography>

      <Paper
        sx={{
          p: 4,
          maxWidth: 500,
          mx: "auto",
          borderRadius: 3,
          boxShadow: 4,
          backgroundColor: "#ffffff",
          "& .MuiTextField-root": { mb: 2 },
        }}
      >
        <TextField
          label="Test Name"
          fullWidth
          value={testName}
          onChange={(e) => setTestName(e.target.value)}
          error={!!errors.testName}
          helperText={errors.testName}
        />
        <TextField
          label="Price"
          type="number"
          fullWidth
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          error={!!errors.price}
          helperText={errors.price}
        />
        <TextField
          label="Sample (e.g., Blood, Urine)"
          fullWidth
          value={sample}
          onChange={(e) => setSample(e.target.value)}
          error={!!errors.sample}
          helperText={errors.sample}
        />

        <Button
          variant="contained"
          color="primary"
          fullWidth
          onClick={handleAddTest}
          sx={{
            mt: 1,
            py: 1.5,
            fontWeight: 600,
            letterSpacing: 1,
            "&:hover": { backgroundColor: "#1565c0" },
          }}
        >
          Add Test
        </Button>
      </Paper>

      <Button
        variant="outlined"
        onClick={() => navigate("/labtechnician-dashboard")}
        sx={{
          mt: 4,
          mx: "auto",
          px: 4,
          py: 1.5,
          fontWeight: 600,
          borderColor: "#1976d2",
          color: "#1976d2",
          "&:hover": {
            borderColor: "#1565c0",
            backgroundColor: "#e3f2fd",
          },
        }}
      >
        Go Back
      </Button>

      <Footer />
    </Box>
  );
};

export default AddTest;
