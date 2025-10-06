// src/components/LabBilling.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";

const LabBilling = () => {
  const [bills, setBills] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/lab-billing")
      .then((res) => setBills(res.data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div style={{ padding: "30px" }}>
      <h2>Lab Test Billing</h2>
      {bills.length > 0 ? (
        <table border="1" cellPadding="10">
          <thead>
            <tr>
              <th>Patient</th>
              <th>Test</th>
              <th>Price</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            {bills.map((bill, idx) => (
              <tr key={idx}>
                <td>{bill.patientName}</td>
                <td>{bill.testName}</td>
                <td>₹{bill.price}</td>
                <td>{new Date(bill.date).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p>No lab bills found.</p>
      )}
    </div>
  );
};

export default LabBilling;
