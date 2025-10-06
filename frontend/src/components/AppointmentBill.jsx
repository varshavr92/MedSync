
import React, { useEffect, useState } from "react";
import axios from "axios";

const AppointmentBill = ({ appointmentId }) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBill = async () => {
      try {
        const res = await axios.get(
          `http://localhost:5000/appointments/${appointmentId}/bill`
        );
        setData(res.data);
      } catch (err) {
        console.error("Error fetching appointment bill:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchBill();
  }, [appointmentId]);

  const handlePrint = () => {
    window.print();
  };

  if (loading) return <p style={{ textAlign: "center" }}>Loading...</p>;
  if (!data)
    return <p style={{ textAlign: "center" }}>No data available for this appointment.</p>;

  const appointmentDateFormatted = data.appointmentDate
    ? new Date(data.appointmentDate).toLocaleDateString()
    : "N/A";
  const paymentDateFormatted = data.paidAt
    ? new Date(data.paidAt).toLocaleString()
    : "N/A";

  return (
    <div
      style={{
        maxWidth: "650px",
        margin: "30px auto",
        padding: "30px",
        border: "1px solid #ddd",
        borderRadius: "10px",
        boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
        fontFamily: "'Roboto', Arial, sans-serif",
        backgroundColor: "#fff",
        color: "#333",
      }}
    >
      <h2
        style={{
          textAlign: "center",
          color: "#1976d2",
          marginBottom: "20px",
          fontWeight: 600,
        }}
      >
        Clinic Receipt
      </h2>

      <div style={{ lineHeight: "1.6", marginBottom: "20px" }}>
        <p>
          <strong>Token No:</strong> {data.tokenNumber || "N/A"}
        </p>
        <p>
          <strong>Patient:</strong> {data.patientName || "N/A"} (ID:{" "}
          {data.patientRegId || "N/A"})
        </p>
        <p>
          <strong>Phone:</strong> {data.patientPhone || "N/A"}
        </p>
        <p>
          <strong>Doctor:</strong> {data.doctorName || "N/A"} (
          {data.doctorSpecialization || "N/A"})
        </p>
        <p>
          <strong>Date:</strong> {appointmentDateFormatted}
        </p>
        <p>
          <strong>Time:</strong> {data.appointmentTime || "N/A"}
        </p>
      </div>

      <hr style={{ border: "1px solid #e0e0e0", margin: "20px 0" }} />

      <div style={{ lineHeight: "1.6", marginBottom: "20px" }}>
        <p>
          <strong>Registration Fee:</strong> ₹{data.regFee || 0}
        </p>
        <p>
          <strong>Consultation Fee:</strong> ₹{data.consultFee || 0}
        </p>
        <p style={{ fontSize: "1.1rem", fontWeight: 600 }}>
          <strong>Total Paid:</strong> ₹{data.total || 0}
        </p>
      </div>

      <hr style={{ border: "1px solid #e0e0e0", margin: "20px 0" }} />

      <div style={{ lineHeight: "1.6", marginBottom: "20px" }}>
        <p>
          <strong>Payment Date:</strong> {paymentDateFormatted}
        </p>
        <p>
          <strong>Payment Method:</strong> {data.paymentMethod || "N/A"}
        </p>
      </div>

      <div style={{ textAlign: "center", marginTop: "30px" }}>
        <button
          onClick={handlePrint}
          style={{
            padding: "12px 25px",
            fontSize: "1rem",
            backgroundColor: "#1976d2",
            color: "#fff",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
            transition: "all 0.3s ease",
          }}
          onMouseOver={(e) => (e.target.style.backgroundColor = "#1565c0")}
          onMouseOut={(e) => (e.target.style.backgroundColor = "#1976d2")}
        >
          🖨 Print
        </button>
      </div>
    </div>
  );
};

export default AppointmentBill;
