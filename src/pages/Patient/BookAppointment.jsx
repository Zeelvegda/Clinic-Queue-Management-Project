import { Box, Typography, Card, CardContent, TextField, Button, Alert } from "@mui/material";
import { useState } from "react";
import { bookAppointment } from "../../services/patientService";
import { useNavigate } from "react-router-dom";

function BookAppointment() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    date: "",
    time: "",
  });
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const getNext15Min = (time) => {
    const [h, m] = time.split(":").map(Number);
    let newMin = m + 15;
    let newHour = h;

    if (newMin >= 60) {
      newMin -= 60;
      newHour += 1;
    }

    return `${String(newHour).padStart(2, "0")}:${String(newMin).padStart(2, "0")}`;
  };

  const handleSubmit = async () => {
    setError(null);
    setSuccess(null);

    // Validate inputs
    if (!form.date || !form.time) {
      setError("Please select both date and time");
      return;
    }

    // Validate date is today or future
    const selectedDate = new Date(form.date);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (selectedDate < today) {
      setError("Appointment date must be today or in the future");
      return;
    }

    setLoading(true);

    try {
      const payload = {
        appointmentDate: form.date,
        timeSlot: `${form.time}-${getNext15Min(form.time)}`
      };

      const response = await bookAppointment(payload);

      setLoading(false);

      if (response?.error) {
        setError(response.error);
      } else {
        setSuccess("✅ Appointment Booked Successfully!");
        setForm({ date: "", time: "" });
        setTimeout(() => navigate("/main/my-appointments"), 2000);
      }
    } catch (err) {
      setLoading(false);
      console.error(err);
      setError("Failed to book appointment. Please try again.");
    }
  };

  const minDate = new Date().toISOString().split('T')[0];

  return (
    <Box sx={{ p: 2 }}>
      <Typography variant="h5" sx={{ mb: 2, fontWeight: "bold" }}>
        Book Appointment
      </Typography>

      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
      {success && <Alert severity="success" sx={{ mb: 2 }}>{success}</Alert>}

      <Card sx={{ maxWidth: 500 }}>
        <CardContent>
          <TextField
            label="Date"
            type="date"
            name="date"
            fullWidth
            sx={{ mb: 2 }}
            InputLabelProps={{ shrink: true }}
            onChange={handleChange}
            value={form.date}
            inputProps={{ min: minDate }}
          />

          <TextField
            label="Time (HH:MM)"
            type="time"
            name="time"
            fullWidth
            sx={{ mb: 3 }}
            InputLabelProps={{ shrink: true }}
            onChange={handleChange}
            value={form.time}
          />

          <Button
            variant="contained"
            fullWidth
            onClick={handleSubmit}
            disabled={loading}
          >
            {loading ? "Booking..." : "Book Appointment"}
          </Button>
        </CardContent>
      </Card>
    </Box>
  );
}

export default BookAppointment;