
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Button from "@mui/material/Button";
import { loadRazorpayScript, openRazorpayCheckout } from "../utils/razorpayHelper";

const BookAppointment = () => {
  const [query, setQuery] = useState("");
  const [patient, setPatient] = useState(null);
  const [doctorList, setDoctorList] = useState([]);
  const [appointment, setAppointment] = useState({
    doctorId: "",
    appointmentDate: "",
    appointmentTime: "",
    regFee: 50,
    consultFee: 250,
    total: 300,
  });

  const [errors, setErrors] = useState({});
  const [isPaid, setIsPaid] = useState(false); // for blur
  const navigate = useNavigate();

  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        const res = await axios.get("http://localhost:5000/doctors");
        setDoctorList(Array.isArray(res.data) ? res.data : []);
      } catch (err) {
        console.error("Error fetching doctors", err);
      }
    };
    fetchDoctors();
  }, []);

  const handleSearch = async () => {
    if (!query.trim()) return alert("Enter RegID or Phone No.");
    try {
      const res = await axios.get(
        `http://localhost:5000/patients/search?query=${query}`
      );
      setPatient(res.data);
    } catch (err) {
      alert("Patient not found");
      setPatient(null);
    }
  };

  const calculateAge = (dob) => {
    if (!dob) return "N/A";
    const birthDate = new Date(dob);
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const m = today.getMonth() - birthDate.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) age--;
    return age;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setAppointment((prev) => {
      const updated = {
        ...prev,
        [name]: name === "regFee" || name === "consultFee" ? Number(value) : value,
      };
      updated.total = Number(updated.regFee || 0) + Number(updated.consultFee || 0);
      return updated;
    });

    setErrors({ ...errors, [name]: "" });
  };

  const validate = () => {
    const newErrors = {};
    if (!patient) newErrors.patient = "Please select a patient first!";
    if (!appointment.doctorId) newErrors.doctorId = "Please select a doctor";
    if (!appointment.appointmentDate) newErrors.appointmentDate = "Appointment date is required";
    else if (new Date(appointment.appointmentDate) < new Date(new Date().setHours(0,0,0,0)))
      newErrors.appointmentDate = "Appointment date cannot be in the past";
    if (!appointment.appointmentTime) newErrors.appointmentTime = "Appointment time is required";
    if (appointment.regFee < 0) newErrors.regFee = "Registration fee must be positive";
    if (appointment.consultFee < 0) newErrors.consultFee = "Consultation fee must be positive";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // existing submit (no payment)
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      const payload = { patientId: patient._id, ...appointment };
      await axios.post("http://localhost:5000/appointments", payload);
      alert("Appointment booked successfully!");
      setQuery("");
      setPatient(null);
      setAppointment({ doctorId: "", appointmentDate: "", appointmentTime: "", regFee: 50, consultFee: 250, total: 300 });
    } catch (err) {
      alert(err.response?.data?.message || "Failed to book appointment");
    }
  };

  
const handlePayNow = async (e) => {
  e.preventDefault();
  if (!validate()) return;

  try {
    // 1️⃣ Create appointment
    const payload = { patientId: patient._id, ...appointment };
    const createRes = await axios.post("http://localhost:5000/appointments", payload);
    const createdAppointment = createRes.data.appointment;

    if (!createdAppointment || !createdAppointment._id) {
      console.error("Appointment creation failed:", createRes.data);
      return alert("Failed to create appointment. Try again.");
    }

    // 2️⃣ Ask user payment method
    const useUPI = window.confirm("Click OK to pay by UPI. Click Cancel to mark as Cash.");

    if (!useUPI) {
      await axios.post("http://localhost:5000/api/payments/cash", {
        refId: createdAppointment._id,
        refType: "appointment",
        amount: createdAppointment.total, // in rupees
      });
      alert("Payment completed (Cash).");
      setIsPaid(true);
      return;
    }

    // 3️⃣ Create Razorpay order
    const orderRes = await axios.post("http://localhost:5000/api/payments/create-order", {
      amount: createdAppointment.total, // **send rupees, backend converts to paise**
      refId: createdAppointment._id,
      refType: "appointment"
    });

    const { order, payment, key } = orderRes.data;

    await loadRazorpayScript();

    // 4️⃣ Open Razorpay checkout
    openRazorpayCheckout({
      order,
      key,
      onSuccess: async (response) => {
        await axios.post("http://localhost:5000/api/payments/verify", {
          razorpay_order_id: response.razorpay_order_id,
          razorpay_payment_id: response.razorpay_payment_id,
          razorpay_signature: response.razorpay_signature,
          paymentId: payment._id,
        });
        alert("Payment completed!");
        setIsPaid(true);
      },
      onFailure: (err) => {
        console.error("Payment failed:", err);
        alert("Payment failed or cancelled.");
      }
    });

  } catch (err) {
    console.error("Payment flow error:", err.response || err);
    alert(err.response?.data?.message || "Payment flow failed");
  }
};


  const styles = {
    container: { padding: 30, fontFamily: "Segoe UI", minHeight: "100vh" },
    title: { textAlign: "center", color: "#2c3e50", marginBottom: 20 },
    searchContainer: { display: "flex", justifyContent: "center", marginBottom: 30 },
    input: { padding: 10, width: 250, borderRadius: 5, border: "1px solid #ccc", marginRight: 10 },
    button: { padding: "10px 20px", border: "none", borderRadius: 5, backgroundColor: "#3498db", color: "white", cursor: "pointer", fontWeight: "bold" },
    patientCard: { maxWidth: 500, margin: "0 auto", padding: 20, borderRadius: 10, backgroundColor: "white", boxShadow: "0 4px 8px rgba(0,0,0,0.1)" },
    blurred: { filter: "blur(3px)", opacity: 0.6, pointerEvents: "none" },
    formLabel: { display: "block", margin: "10px 0 5px", fontWeight: "bold", color: "#2c3e50" },
    formInput: { width: "100%", padding: 8, borderRadius: 5, border: "1px solid #ccc", marginBottom: 5 },
    errorStyle: { color: "red", fontSize: 13, marginBottom: 10 },
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Book Appointment</h2>

      <div style={styles.searchContainer}>
        <input
          type="text"
          placeholder="🔍 Search by RegID or Phone"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          style={styles.input}
        />
        <button onClick={handleSearch} style={styles.button}>Search</button>
      </div>
      {errors.patient && <div style={styles.errorStyle}>{errors.patient}</div>}

      {patient && (
        <div style={{ ...styles.patientCard, ...(isPaid ? styles.blurred : {}) }}>
          <h3>Patient Details</h3>
          <p><strong>Name:</strong> {patient.name}</p>
          <p><strong>Age:</strong> {calculateAge(patient.dob)}</p>

          <form onSubmit={handleSubmit}>
            <label style={styles.formLabel}>Doctor:</label>
            <select
              name="doctorId"
              value={appointment.doctorId}
              onChange={handleChange}
              style={styles.formInput}
            >
              <option value="">Select Doctor</option>
              {doctorList.map((doc) => (
                <option key={doc._id} value={doc._id}>{doc.name} ({doc.specialization})</option>
              ))}
            </select>
            {errors.doctorId && <div style={styles.errorStyle}>{errors.doctorId}</div>}

            <label style={styles.formLabel}>Date:</label>
            <input type="date" name="appointmentDate" value={appointment.appointmentDate} onChange={handleChange} style={styles.formInput} />
            {errors.appointmentDate && <div style={styles.errorStyle}>{errors.appointmentDate}</div>}

            <label style={styles.formLabel}>Time:</label>
            <input type="time" name="appointmentTime" value={appointment.appointmentTime} onChange={handleChange} style={styles.formInput} />
            {errors.appointmentTime && <div style={styles.errorStyle}>{errors.appointmentTime}</div>}

            <label style={styles.formLabel}>Registration Fee:</label>
            <input type="number" name="regFee" value={appointment.regFee} onChange={handleChange} style={styles.formInput} />
            {errors.regFee && <div style={styles.errorStyle}>{errors.regFee}</div>}

            <label style={styles.formLabel}>Consultation Fee:</label>
            <input type="number" name="consultFee" value={appointment.consultFee} onChange={handleChange} style={styles.formInput} />
            {errors.consultFee && <div style={styles.errorStyle}>{errors.consultFee}</div>}

            <label style={styles.formLabel}>Total:</label>
            <input type="number" value={appointment.total} readOnly style={styles.formInput} />

            {/* NEW: Pay Now button above submit */}
            <button
              type="button"
              onClick={handlePayNow}
              style={{ ...styles.button, width: "100%", marginTop: 10, backgroundColor: "#2ecc71" }}
            >
              Pay Now
            </button>

            <button type="submit" style={{ ...styles.button, width: "100%", marginTop: 10 }}>Book Appointment</button>
          </form>
        </div>
      )}

      <Button
        variant="outlined"
        style={{ marginTop: 16, backgroundColor: "", marginLeft: "45%" }}
        onClick={() => navigate("/receptionist-dashboard")}
      >
        Go Back
      </Button>
    </div>
  );
};

export default BookAppointment;
