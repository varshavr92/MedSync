import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";
import Footer from "./Footer";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  // Captcha states
  const [captchaSvg, setCaptchaSvg] = useState("");
  const [captchaInput, setCaptchaInput] = useState("");

  const navigate = useNavigate();

  // 🔹 Load captcha on mount
  useEffect(() => {
    loadCaptcha();
  }, []);

  const loadCaptcha = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/captcha", {
        withCredentials: true, // required for session
      });
      setCaptchaSvg(res.data);
    } catch (err) {
      console.error("Failed to load captcha", err);
    }
  };

  // validate single field
  const validateField = (name, value) => {
    let error = "";

    if (!value) {
      error = `${name.charAt(0).toUpperCase() + name.slice(1)} is required`;
    } else {
      if (name === "email") {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
          error = "Enter a valid email";
        }
      }
      if (name === "password" && value.length < 6) {
        error = "Password must be at least 6 characters";
      }
      if (name === "captchaInput" && value.length < 1) {
        error = "Captcha is required";
      }
    }
    setErrors((prev) => ({ ...prev, [name]: error }));
    return error === "";
  };

  const validateForm = () => {
    const isEmailValid = validateField("email", email);
    const isPasswordValid = validateField("password", password);
    const isCaptchaValid = validateField("captchaInput", captchaInput);
    return isEmailValid && isPasswordValid && isCaptchaValid;
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setErrors("");

    if (!validateForm()) return; // stop if frontend validation fails
    setLoading(true);

    try {
      // 🔹 Step 1: Verify captcha
      const captchaRes = await axios.post(
        "http://localhost:5000/api/verify-captcha",
        { captchaInput },
        { withCredentials: true }
      );

      if (!captchaRes.data.success) {
        alert(" Invalid captcha, try again");
        loadCaptcha();
        setLoading(false);
        return;
      }

      // 🔹 Step 2: Proceed with login if captcha is correct
      const response = await axios.post(
        "http://localhost:5000/admin/login",
        { email, password },
        { withCredentials: true }
      );

      localStorage.setItem("token", response.data.token);

      // Redirect based on role
      if (response.data.role === "Admin") {
        navigate("/admin-dashboard");
      } else if (response.data.role === "Receptionist") {
        navigate("/receptionist-dashboard");
      } else if (response.data.role === "Doctor") {
        localStorage.setItem("doctorId", response.data.userId); // save doctor ID
        navigate("/doctor-dashboard");
      }  else if (response.data.role === "Pharmacist") {
        navigate("/pharmacist-dashboard");
      }
      else if (response.data.role === "Labtechnician") {
        navigate("/labtechnician-dashboard");
      }

      alert("Login successful!");
    } catch (err) {
      if (err.response && err.response.data && err.response.data.message) {
        alert(err.response.data.message);
      } else {
        alert("Login failed");
      }
    }

    setLoading(false);
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* Main login box */}
      <div className="flex-grow flex justify-center items-center">
        <Box
          sx={{
            position: "relative",
            zIndex: 1,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Paper
            elevation={6}
            sx={{
              p: 4,
              borderRadius: 3,
              maxWidth: 350,
              width: "100%",
              bgcolor: "white",
              textAlign: "center",
            }}
          >
            <Typography variant="h5" gutterBottom>
              Login
            </Typography>
            <form onSubmit={handleLogin}>
              <TextField
                fullWidth
                label="Email"
                type="email"
                margin="normal"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  validateField("email", e.target.value);
                }}
                error={!!errors.email}
                helperText={errors.email}
                required
              />
              <TextField
                fullWidth
                label="Password"
                type="password"
                margin="normal"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  validateField("password", e.target.value);
                }}
                error={!!errors.password}
                helperText={errors.password}
                required
              />

              {/* 🔹 Captcha Section */}
              <div
                style={{
                  marginTop: "15px",
                  marginBottom: "15px",
                  textAlign: "center",
                }}
              >
                <div
                  dangerouslySetInnerHTML={{ __html: captchaSvg }}
                  style={{ marginBottom: "10px" }}
                />
                <TextField
                  fullWidth
                  label="Enter Captcha"
                  margin="normal"
                  value={captchaInput}
                  onChange={(e) => {
                    setCaptchaInput(e.target.value);
                    validateField("captchaInput", e.target.value);
                  }}
                  error={!!errors.captchaInput}
                  helperText={errors.captchaInput}
                  required
                />
                <Button
                  variant="outlined"
                  size="small"
                  onClick={loadCaptcha}
                  sx={{ mt: 1 }}
                >
                  Refresh Captcha
                </Button>
              </div>

              {errors.submit && (
                <Typography color="error" variant="body2" sx={{ mt: 1 }}>
                  {errors.submit}
                </Typography>
              )}
              <Button
                fullWidth
                variant="contained"
                sx={{ mt: 2, bgcolor: "primary.main" }}
                type="submit"
                disabled={loading}
              >
                {loading ? "Logging in..." : "Login"}
              </Button>
            </form>
          </Paper>
        </Box>
      </div>
      <Footer />
    </div>
  );
};

export default Login;
