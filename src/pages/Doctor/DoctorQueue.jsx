import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Box,
  Typography,
  Alert,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Button
} from "@mui/material";
import { getDoctorQueue } from "../../services/doctorService";

function DoctorQueue() {
  const [queue, setQueue] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    fetchQueue();
  }, []);

  const fetchQueue = async () => {
    setLoading(true);
    setError(null);
    const res = await getDoctorQueue();
    setLoading(false);

    if (res?.error) {
      setError(res.error);
      return;
    }
    setQueue(Array.isArray(res) ? res : []);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "waiting":
        return "#FFA500"; // Orange
      case "in_progress":
        return "#2e7d32"; // Green
      case "done":
        return "#1976d2"; // Blue
      case "skipped":
        return "#d32f2f"; // Red
      default:
        return "#757575"; // Gray
    }
  };

  const getStatusLabel = (status) => {
    return status?.replace(/_/g, "-") || "N/A";
  };

  return (
    <Box sx={{ p: 2 }}>
      <Typography variant="h5" sx={{ mb: 2, fontWeight: "bold" }}>
        Today's Queue
      </Typography>

      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

      {loading ? (
        <Typography>Loading...</Typography>
      ) : queue.length === 0 ? (
        <Typography>No queue entries for today.</Typography>
      ) : (
        <TableContainer component={Paper}>
          <Table>
            <TableHead sx={{ backgroundColor: "#f5f5f5" }}>
              <TableRow>
                <TableCell><strong>Token</strong></TableCell>
                <TableCell><strong>Patient</strong></TableCell>
                <TableCell><strong>Status</strong></TableCell>
                <TableCell><strong>Appointment ID</strong></TableCell>
                <TableCell><strong>Actions</strong></TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {queue.map((item) => (
                <TableRow key={item.id} hover>
                  <TableCell>{item.tokenNumber}</TableCell>
                  <TableCell>{item.patientName || "-"}</TableCell>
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
                      {getStatusLabel(item.status)}
                    </Box>
                  </TableCell>
                  <TableCell>{item.appointmentId}</TableCell>
                  <TableCell>
                    <Button
                      size="small"
                      variant="contained"
                      sx={{
                        backgroundColor: "#2e7d32",
                        mr: 1,
                        mb: 0.5,
                        textTransform: "none"
                      }}
                      onClick={() => navigate(`/main/doctor/prescription/${item.appointmentId}`)}
                    >
                      Add medicine
                    </Button>
                    <Button
                      size="small"
                      variant="contained"
                      sx={{
                        backgroundColor: "#2e7d32",
                        mb: 0.5,
                        textTransform: "none"
                      }}
                      onClick={() => navigate(`/main/doctor/report/${item.appointmentId}`)}
                    >
                      Add report
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}
    </Box>
  );
}

export default DoctorQueue;
