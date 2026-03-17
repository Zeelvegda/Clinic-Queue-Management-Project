import "./App.css";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Users from "./pages/Admin/Users";
import MyPrescriptions from "./pages/Patient/MyPrescriptions";
import MyReports from "./pages/Patient/MyReports";
import BookAppointment from "./pages/Patient/BookAppointment";
import MyAppointments from "./pages/Patient/MyAppointments";
import DoctorQueue from "./pages/Doctor/DoctorQueue";
import AddPrescription from "./pages/Doctor/AddPrescription";
import AddReport from "./pages/Doctor/AddReport";
import Queue from "./pages/Receptionist/Queue";
import Layout from "./components/Layout";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { AuthProvider } from "./context/AuthProvider";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/login" element={<Login />} />

          <Route
            path="/main"
            element={
              <ProtectedRoute>
                <Layout />
              </ProtectedRoute>
            }
          >
            <Route path="dashboard" element={<Dashboard />} />
            <Route
              path="users"
              element={
                <ProtectedRoute allowedRoles={["admin"]}>
                  <Users />
                </ProtectedRoute>
              }
            />

            <Route
              path="book"
              element={
                <ProtectedRoute allowedRoles={["patient"]}>
                  <BookAppointment />
                </ProtectedRoute>
              }
            />
            <Route
              path="my-appointments"
              element={
                <ProtectedRoute allowedRoles={["patient"]}>
                  <MyAppointments />
                </ProtectedRoute>
              }
            />
            <Route
              path="prescriptions"
              element={
                <ProtectedRoute allowedRoles={["patient"]}>
                  <MyPrescriptions />
                </ProtectedRoute>
              }
            />
            <Route
              path="reports"
              element={
                <ProtectedRoute allowedRoles={["patient"]}>
                  <MyReports />
                </ProtectedRoute>
              }
            />

            <Route
              path="doctor-queue"
              element={
                <ProtectedRoute allowedRoles={["doctor"]}>
                  <DoctorQueue />
                </ProtectedRoute>
              }
            />
            <Route
              path="doctor/prescription/:appointmentId"
              element={
                <ProtectedRoute allowedRoles={["doctor"]}>
                  <AddPrescription />
                </ProtectedRoute>
              }
            />
            <Route
              path="doctor/report/:appointmentId"
              element={
                <ProtectedRoute allowedRoles={["doctor"]}>
                  <AddReport />
                </ProtectedRoute>
              }
            />

            <Route
              path="queue"
              element={
                <ProtectedRoute allowedRoles={["receptionist"]}>
                  <Queue />
                </ProtectedRoute>
              }
            />
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;


