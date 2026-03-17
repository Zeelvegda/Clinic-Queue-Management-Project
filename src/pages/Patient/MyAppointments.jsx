import {
  Box,
  Typography,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Alert,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper
} from "@mui/material";
import { useEffect, useState } from "react";
import { getMyAppointments, getAppointmentDetails } from "../../services/patientService";

function MyAppointments() {
  const [appointments, setAppointments] = useState([]);
  const [selectedAppointment, setSelectedAppointment] = useState(null);
  const [details, setDetails] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getMyAppointments();
      if (data?.error) {
        setError(data.error);
        setAppointments([]);
      } else {
        setAppointments(Array.isArray(data) ? data : []);
      }
    } catch (err) {
      console.error(err);
      setError("Failed to fetch appointments");
    }
    setLoading(false);
  };

  const handleViewDetails = async (appointmentId) => {
    setLoading(true);
    setError(null);
    try {
      const data = await getAppointmentDetails(appointmentId);
      if (data?.error) {
        setError(data.error);
      } else {
        setDetails(data);
        setSelectedAppointment(appointmentId);
        setOpen(true);
      }
    } catch (err) {
      console.error(err);
      setError("Failed to fetch appointment details");
    }
    setLoading(false);
  };

  const handleClose = () => {
    setOpen(false);
    setDetails(null);
    setSelectedAppointment(null);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "scheduled":
        return "#2196F3"; // Blue
      case "completed":
        return "#4CAF50"; // Green
      case "cancelled":
        return "#f44336"; // Red
      default:
        return "#757575"; // Gray
    }
  };

  return (
    <Box sx={{ p: 2 }}>
      <Typography variant="h5" sx={{ mb: 2, fontWeight: "bold" }}>
        My Appointments
      </Typography>

      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

      {loading ? (
        <Typography>Loading...</Typography>
      ) : appointments.length === 0 ? (
        <Typography>No appointments found.</Typography>
      ) : (
        <TableContainer component={Paper}>
          <Table>
            <TableHead sx={{ backgroundColor: "#f5f5f5" }}>
              <TableRow>
                <TableCell><strong>Date</strong></TableCell>
                <TableCell><strong>Time</strong></TableCell>
                <TableCell><strong>Status</strong></TableCell>
                <TableCell><strong>Token</strong></TableCell>
                <TableCell><strong>Actions</strong></TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {appointments.map((item) => (
                <TableRow key={item.id} hover>
                  <TableCell>{item.appointmentDate}</TableCell>
                  <TableCell>{item.timeSlot}</TableCell>
                  <TableCell>
                    <Box
                      sx={{
                        backgroundColor: getStatusColor(item.status),
                        color: "white",
                        padding: "4px 12px",
                        borderRadius: "4px",
                        display: "inline-block",
                        fontSize: "0.85rem",
                        fontWeight: "500"
                      }}
                    >
                      {item.status}
                    </Box>
                  </TableCell>
                  <TableCell>{item.queueEntry?.tokenNumber || "-"}</TableCell>
                  <TableCell>
                    <Button
                      variant="contained"
                      size="small"
                      sx={{ textTransform: "none" }}
                      onClick={() => handleViewDetails(item.id)}
                    >
                      View Details
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}

      <Dialog open={open} onClose={handleClose} maxWidth="md" fullWidth>
        <DialogTitle>Appointment Details</DialogTitle>
        <DialogContent sx={{ pt: 2 }}>
          {details && (
            <>
              <Typography sx={{ mb: 2 }}>
                <strong>Date:</strong> {details.appointmentDate}
              </Typography>
              <Typography sx={{ mb: 2 }}>
                <strong>Time:</strong> {details.timeSlot}
              </Typography>
              <Typography sx={{ mb: 2 }}>
                <strong>Status:</strong> {details.status}
              </Typography>
              <Typography sx={{ mb: 2 }}>
                <strong>Token:</strong> {details.queueEntry?.tokenNumber}
              </Typography>

              {details.prescription && (
                <Box sx={{ mt: 3, p: 2, backgroundColor: "#f9f9f9", borderRadius: 1 }}>
                  <Typography variant="h6" sx={{ mb: 1 }}>
                    Prescription
                  </Typography>
                  <Typography sx={{ mb: 1 }}>
                    <strong>Doctor:</strong> {details.prescription.doctor?.name || "-"}
                  </Typography>
                  <Typography sx={{ mb: 2 }}>
                    <strong>Notes:</strong> {details.prescription.notes || "-"}
                  </Typography>
                  <Typography variant="subtitle2" sx={{ mb: 1 }}>
                    <strong>Medicines:</strong>
                  </Typography>
                  {details.prescription.medicines && details.prescription.medicines.map((med, i) => (
                    <Typography key={i} sx={{ ml: 2 }}>
                      - {med.name} ({med.dosage}) for {med.duration}
                    </Typography>
                  ))}
                </Box>
              )}

              {details.report && (
                <Box sx={{ mt: 3, p: 2, backgroundColor: "#f9f9f9", borderRadius: 1 }}>
                  <Typography variant="h6" sx={{ mb: 1 }}>
                    Report
                  </Typography>
                  <Typography sx={{ mb: 1 }}>
                    <strong>Doctor:</strong> {details.report.doctor?.name || "-"}
                  </Typography>
                  <Typography sx={{ mb: 1 }}>
                    <strong>Diagnosis:</strong> {details.report.diagnosis || "-"}
                  </Typography>
                  <Typography sx={{ mb: 1 }}>
                    <strong>Test Recommended:</strong> {details.report.testRecommended || "-"}
                  </Typography>
                  <Typography>
                    <strong>Remarks:</strong> {details.report.remarks || "-"}
                  </Typography>
                </Box>
              )}
            </>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose} variant="contained">
            Close
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}

export default MyAppointments;