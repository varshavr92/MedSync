





import React, { useState, useEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import Login from "./components/Login";
import AdminDashboard from "./components/AdminDashboard";
import ReceptionistDashboard from "./components/ReceptionistDashboard";
import DoctorDashboard from "./components/DoctorDashboard";
import AddStaff from "./components/AddStaff";
import ViewStaff from "./components/ViewStaff";
import PatientDetails from "./components/PatientDetails";
import ViewPatients from "./components/ViewPatients";
import BookAppointment from "./components/BookAppointment";
import PrescriptionHistory from "./components/PrescriptionHistory";
import Pharmacist from "./components/Pharmacist";
import LabTechnician from "./components/LabTechnician";
import AddMedicine from "./components/AddMedicine";
import ViewStock from "./components/ViewStock";
import DoctorPrescriptions from "./components/DoctorPrescription";
import AddTest from "./components/AddTest";
import ViewTests from "./components/ViewTest";
import LabPrescription from "./components/Labprescription";
import PharBillingTable from "./components/PharBillingTable";
import ReceptionistBilling from "./components/ReceptionistBilling";
import AppointmentBill from "./components/AppointmentBill";
import PharmacyBill from "./components/PharmacyBill";
// import LabBillingTable from "./components/LabBillTable";
// import LabBillReceipt from "./components/LabBillReceipt";
// import LabTestBilling from "./components/LabBillTable";
// import LabPrescriptionsList from "./components/LabPrescriptionsList";
import LabPrescriptions from "./components/Labprescription";
import LabPrescriptionDetails from "./components/LabPrescriptionsList";
import BillingPage from "./components/LabBillReceipt";

const App = () => {
  const [token, setToken] = useState(localStorage.getItem("token"));
  const location = useLocation();

  // Sync token state with localStorage
  useEffect(() => {
    const handleStorage = () => setToken(localStorage.getItem("token"));
    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, []);

  useEffect(() => {
    const originalSetItem = localStorage.setItem;
    localStorage.setItem = function (key, value) {
      originalSetItem.apply(this, arguments);
      if (key === "token") setToken(value);
    };
    return () => {
      localStorage.setItem = originalSetItem;
    };
  }, []);

  const hideNavbarPaths = ["/", "/login"];
  const showNavbar = token && !hideNavbarPaths.includes(location.pathname);

  return (
    <div>
      {showNavbar && <Navbar />}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/admin-dashboard" element={<AdminDashboard />} />
        <Route path="/receptionist-dashboard" element={<ReceptionistDashboard />} />
        <Route path="/doctor-dashboard" element={<DoctorDashboard />} />
        <Route path="/add-staff" element={<AddStaff />} />
        <Route path="/viewstaff" element={<ViewStaff />} />
        <Route path="/add-patient" element={<PatientDetails />} />
        <Route path="/all" element={<ViewPatients />} />
        <Route path="/book-appointment" element={<BookAppointment />} />
        <Route path="/history" element={<PrescriptionHistory />} />
        <Route path="/pharmacist-dashboard" element={<Pharmacist />} />
        <Route path="/labtechnician-dashboard" element={<LabTechnician />} />
        <Route path="/pharmacist/add-medicine" element={<AddMedicine />} />
        <Route path="/pharmacist/viewstock" element={<ViewStock />} />
        <Route path="/doctor-prescriptions" element={<DoctorPrescriptions />} />
        <Route path="/addtest" element={<AddTest />} />
        <Route path="/viewtest" element={<ViewTests />} />
        <Route path="/labprescription/:id" element={<LabPrescription />} />
        <Route path="/pharmacist-dashboard/billing" element={<PharBillingTable />} />
        <Route path="/receptionist/billing" element={<ReceptionistBilling />} />
        <Route path="/appointments/:appointmentId/bill" element={<AppointmentBill />} />

        {/* NEW: PharmacyBill route */}
        <Route path="/prescriptions/:prescriptionId/bill" element={<PharmacyBill />} />
        {/* <Route path="/lab-billing" element={<LabBillingTable/>}/> */}
        {/* <Route path ='/lab-billing/:id' element={<LabBillReceipt/>}/> */}
        {/* <Route path="/lab-test-billing" element={<LabTestBilling/> } /> */}
        {/* <Route path="/labprescriptions" element={<LabPrescriptionsList />} /> */}
          <Route path="/labprescriptions" element={<LabPrescriptions/> } />
        <Route path="/lab-prescription/:id" element={<LabPrescriptionDetails />} />
        <Route path="/lab-test-billing" element={<BillingPage />} />



      </Routes>
    </div>
  );
};

export default App;
