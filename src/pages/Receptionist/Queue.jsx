import { useEffect, useState } from "react";
import {
  Box,
  Typography,
  Card,
  CardContent,
  TextField,
  Button,
  Alert,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper
} from "@mui/material";
import { getDailyQueue, updateQueueStatus } from "../../services/receptionistService";

function Queue() {
  const [date, setDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [queue, setQueue] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchQueue(date);
  }, [date]);

  const fetchQueue = async (selectedDate) => {
    setLoading(true);
    setError(null);
    const res = await getDailyQueue(selectedDate);
    setLoading(false);

    if (res?.error) {
      setError(res.error);
      return;
    }

    setQueue(Array.isArray(res) ? res : []);
  };

  const handleStatusChange = async (id, status) => {
    setError(null);
    const apiStatus = status.replace("_", "-"); // Convert in_progress to in-progress for API
    const res = await updateQueueStatus(id, apiStatus);

    if (res?.error) {
      setError(res.error);
      return;
    }

    // Refresh list after update
    await fetchQueue(date);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "waiting":
        return "#FFA500"; // Orange
      case "in-progress":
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
    return status?.replace("_", "-") || "N/A";
  };

  return (
    <Box sx={{ p: 2 }}>
      <Typography variant="h5" sx={{ mb: 2, fontWeight: "bold" }}>
        Queue (manage)
      </Typography>

      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

      <Card sx={{ mb: 3 }}>
        <CardContent>
          <TextField
            label="Date"
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            InputLabelProps={{ shrink: true }}
            variant="outlined"
            size="small"
          />
        </CardContent>
      </Card>

      {loading ? (
        <Typography>Loading...</Typography>
      ) : queue.length === 0 ? (
        <Typography>No queue entries for this date.</Typography>
      ) : (
        <TableContainer component={Paper}>
          <Table>
            <TableHead sx={{ backgroundColor: "#f5f5f5" }}>
              <TableRow>
                <TableCell><strong>Token</strong></TableCell>
                <TableCell><strong>Patient</strong></TableCell>
                <TableCell><strong>Phone</strong></TableCell>
                <TableCell><strong>Time slot</strong></TableCell>
                <TableCell><strong>Status</strong></TableCell>
                <TableCell><strong>Actions</strong></TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {queue.map((item) => (
                <TableRow key={item.id} hover>
                  <TableCell>{item.tokenNumber}</TableCell>
                  <TableCell>{item.appointment?.patient?.name || "-"}</TableCell>
                  <TableCell>{item.appointment?.patient?.phone || "—"}</TableCell>
                  <TableCell>
                    {item.appointment?.timeSlot || "—"}
                  </TableCell>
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
                      onClick={() => handleStatusChange(item.id, "in-progress")}
                      disabled={item.status !== "waiting"}
                    >
                      In progress
                    </Button>
                    <Button
                      size="small"
                      variant="outlined"
                      sx={{ mr: 1, mb: 0.5, textTransform: "none" }}
                      onClick={() => handleStatusChange(item.id, "skipped")}
                      disabled={item.status !== "waiting"}
                    >
                      Skip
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

export default Queue;
