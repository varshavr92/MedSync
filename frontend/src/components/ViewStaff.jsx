import React, { useEffect, useState } from "react";
import axios from "axios";
import Button from "@mui/material/Button";
import { useNavigate } from "react-router-dom";

const ViewStaff = () => {
  const [staff, setStaff] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

 
 
  useEffect(() => {
    const fetchStaff = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await axios.get("http://localhost:5000/admin/staff", {
          headers: { Authorization: token },
        });
        setStaff(res.data);
      } catch (err) {
        setError("Failed to fetch staff");
      }
      setLoading(false);
    };
    fetchStaff();
  }, []);

  
 
 
  const deleteStaff = async (id) => {
    if (!window.confirm("Are you sure you want to delete this staff?")) return;
    try {
      const token = localStorage.getItem("token");
      const res = await axios.delete(
        `http://localhost:5000/admin/delete-staff/${id}`,
        { headers: { Authorization: token } }
      );

      alert(res.data.message);
      setStaff((prev) => prev.filter((s) => s._id !== id)); // remove locally
    } catch (err) {
      alert("Failed to delete staff");
    }
  };

  if (loading) return <div>Loading...</div>;
  if (error) return <div>{error}</div>;

  return (
    <div
  style={{
    padding: "40px",
    // background: "linear-gradient(135deg, #f5f7fa, #e3f2fd)",
    minHeight: "100vh",
    borderRadius: "8px",
  }}
>
  <h2
    style={{
      textAlign: "center",
      marginBottom: "20px",
      color: "#1976d2",
      fontWeight: "700",
      letterSpacing: "1px",
    }}
  >
    Staff List
  </h2>
  <table
    style={{
      width: "100%",
      borderCollapse: "collapse",
      // background: "#fff",
      boxShadow: "0px 4px 15px rgba(0,0,0,0.1)",
      borderRadius: "8px",
      overflow: "hidden",
    }}
  >
    <thead style={{ background: "#1976d2", color: "white" }}>
      <tr>
        <th style={{ padding: "12px" }}>Name</th>
        <th style={{ padding: "12px" }}>Email</th>
        <th style={{ padding: "12px" }}>Phone</th>
        <th style={{ padding: "12px" }}>Address</th>
        <th style={{ padding: "12px" }}>Gender</th>
        <th style={{ padding: "12px" }}>Date of Birth</th>
        <th style={{ padding: "12px" }}>Specialization</th>
        <th style={{ padding: "12px" }}>Role</th>
        <th style={{ padding: "12px" }}>Password</th>
        <th style={{ padding: "12px" }} colSpan={2}>
          Actions
        </th>
      </tr>
    </thead>
    <tbody>
      {staff.map((s, idx) => (
        <tr
          key={idx}
          style={{
            textAlign: "center",
            backgroundColor: idx % 2 === 0 ? "#f9f9f9" : "#ffffff",
            transition: "background 0.2s",
          }}
          onMouseEnter={(e) =>
            (e.currentTarget.style.backgroundColor = "#e3f2fd")
          }
          onMouseLeave={(e) =>
            (e.currentTarget.style.backgroundColor =
              idx % 2 === 0 ? "#f9f9f9" : "#ffffff")
          }
        >
          <td style={{ padding: "10px" }}>{s.name || "-"}</td>
          <td style={{ padding: "10px" }}>{s.email || "-"}</td>
          <td style={{ padding: "10px" }}>{s.phone || "-"}</td>
          <td style={{ padding: "10px" }}>{s.address || "-"}</td>
          <td style={{ padding: "10px" }}>{s.gender || "-"}</td>
          <td style={{ padding: "10px" }}>{s.dob || "-"}</td>
          <td style={{ padding: "10px" }}>{s.specialization || "-"}</td>
          <td style={{ padding: "10px" }}>{s.role}</td>
          <td style={{ padding: "10px" }}>{s.plainPassword || "_"}</td>
          <td style={{ padding: "10px" }}>
            <Button
              style={{
                backgroundColor: "#5b69d4ff",
                color: "white",
                fontWeight: "600",
                borderRadius: "6px",
                padding: "6px 14px",
                textTransform: "none",
              }}
              onClick={() => navigate("/add-staff", { state: { staff: s } })}
            >
              Update
            </Button>
          </td>
          <td style={{ padding: "10px" }}>
            <Button
              style={{
                backgroundColor: "#e53935",
                color: "white",
                fontWeight: "600",
                borderRadius: "6px",
                padding: "6px 14px",
                textTransform: "none",
              }}
              onClick={() => deleteStaff(s._id)}
            >
              Delete
            </Button>
          </td>
        </tr>
      ))}
    </tbody>
  </table>

  <div style={{ textAlign: "center", marginTop: "30px" }}>
    <Button
      variant="contained"
      sx={{
        backgroundColor: "#1976d2",
        color: "white",
        textTransform: "none",
        borderRadius: "8px",
        px: 4,
        py: 1.2,
        "&:hover": { backgroundColor: "#0d47a1" },
      }}
      onClick={() => navigate("/admin-dashboard")}
    >
      Go Back
    </Button>
  </div>
</div>

  );
};

export default ViewStaff;
