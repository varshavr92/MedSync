


import React, { useEffect, useState } from "react";
import {
  Box,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Button,
  TextField,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from "@mui/material";
import axios from "axios";
import Footer from "./Footer";
import { useNavigate } from "react-router-dom";

const ViewTests = () => {
  const [tests, setTests] = useState([]);
  const [editTest, setEditTest] = useState(null);
  const navigate = useNavigate();

  const fetchTests = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/labtests");
      setTests(res.data);
    } catch (err) {
      console.error(err);
      alert("Failed to fetch tests");
    }
  };

  useEffect(() => {
    fetchTests();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this test?")) return;

    try {
      await axios.delete(`http://localhost:5000/api/labtests/${id}`);
      fetchTests();
    } catch (err) {
      console.error(err);
      alert("Failed to delete test");
    }
  };

  const handleUpdate = async () => {
    if (!editTest.testName || !editTest.price || !editTest.sample) {
      alert("All fields are required");
      return;
    }

    try {
      await axios.put(`http://localhost:5000/api/labtests/${editTest._id}`, {
        testName: editTest.testName,
        price: parseFloat(editTest.price),
        sample: editTest.sample,
      });
      setEditTest(null);
      fetchTests();
    } catch (err) {
      console.error(err);
      alert("Failed to update test");
    }
  };

  return (
    <Box
      sx={{
        p: 4,
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <Typography
        variant="h4"
        align="center"
        gutterBottom
        sx={{ fontWeight: 700, color: "#1976d2", mb: 4, letterSpacing: 1.5 }}
      >
        Lab Tests
      </Typography>

      <TableContainer
        component={Paper}
        sx={{ maxWidth: "900px", mx: "auto", mb: 4, borderRadius: 3, boxShadow: 4 }}
      >
        <Table>
          <TableHead>
            <TableRow sx={{ backgroundColor: "#e3f2fd" }}>
              <TableCell sx={{ fontWeight: 600 }}>Test Name</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Sample</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Price (₹)</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {tests.map((test) => (
              <TableRow
                key={test._id}
                sx={{
                  "&:hover": { backgroundColor: "#f1f8e9" },
                }}
              >
                <TableCell>{test.testName}</TableCell>
                <TableCell>{test.sample}</TableCell>
                <TableCell>{test.price}</TableCell>
                <TableCell>
                  <Button
                    variant="contained"
                    sx={{
                      mr: 1,
                      backgroundColor: "#5d61b9ff",
                      color: "white",
                      "&:hover": { backgroundColor: "#310f86ff" },
                    }}
                    onClick={() => setEditTest(test)}
                  >
                    UPDATE
                  </Button>
                  <Button
                    variant="contained"
                    sx={{
                      backgroundColor: "#ef5350",
                      color: "white",
                      "&:hover": { backgroundColor: "#e53935" },
                    }}
                    onClick={() => handleDelete(test._id)}
                  >
                    Delete
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Edit Dialog */}
      {editTest && (
        <Dialog open onClose={() => setEditTest(null)}>
          <DialogTitle sx={{ backgroundColor: "#1976d2", color: "#fff" }}>
            Edit Lab Test
          </DialogTitle>
          <DialogContent sx={{ backgroundColor: "#f5f5f5", minWidth: 400 }}>
            <TextField
              label="Test Name"
              fullWidth
              sx={{ mb: 2 }}
              value={editTest.testName}
              onChange={(e) =>
                setEditTest({ ...editTest, testName: e.target.value })
              }
            />
            <TextField
              label="Price"
              type="number"
              fullWidth
              sx={{ mb: 2 }}
              value={editTest.price}
              onChange={(e) =>
                setEditTest({ ...editTest, price: e.target.value })
              }
            />
            <TextField
              label="Sample"
              fullWidth
              sx={{ mb: 2 }}
              value={editTest.sample}
              onChange={(e) =>
                setEditTest({ ...editTest, sample: e.target.value })
              }
            />
          </DialogContent>
          <DialogActions sx={{ backgroundColor: "#f5f5f5" }}>
            <Button onClick={() => setEditTest(null)}>Cancel</Button>
            <Button
              onClick={handleUpdate}
              variant="contained"
              sx={{
                backgroundColor: "#1976d2",
                color: "#fff",
                "&:hover": { backgroundColor: "#1565c0" },
              }}
            >
              Update
            </Button>
          </DialogActions>
        </Dialog>
      )}

      <Button
        variant="outlined"
        sx={{
          mt: 2,
          mx: "auto",
          px: 4,
          py: 1.5,
          fontWeight: 600,
          borderColor: "#1976d2",
          color: "#1976d2",
          "&:hover": { borderColor: "#1565c0", backgroundColor: "#e3f2fd" },
        }}
        onClick={() => navigate("/labtechnician-dashboard")}
      >
        Go Back
      </Button>

      <Footer />
    </Box>
  );
};

export default ViewTests;
