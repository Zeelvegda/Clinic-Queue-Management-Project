import { useAuth } from "../context/AuthProvider";
import AdminDashboard from "./Admin/AdminDashboard";
import PatientDashboard from "./Patient/PatientDashboard";
import DoctorDashboard from "./Doctor/DoctorDashboard";
import ReceptionDashboard from "./Receptionist/ReceptionDashboard";

export default function Dashboard() {
  const { user } = useAuth();

  if (!user) return null;

  switch (user.role) {
    case "admin":
      return <AdminDashboard />;
    case "doctor":
      return <DoctorDashboard />;
    case "receptionist":
      return <ReceptionDashboard />;
    case "patient":
      return <PatientDashboard />;
    default:
      return <div>Unknown role</div>;
  }
}
