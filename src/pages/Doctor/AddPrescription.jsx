import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  Box,
  Typography,
  Card,
  CardContent,
  TextField,
  Button,
  Grid,
  Alert
} from "@mui/material";
import { addPrescription } from "../../services/doctorService";

function AddPrescription() {
  const { appointmentId } = useParams();
  const navigate = useNavigate();

  const [medicines, setMedicines] = useState([{ name: "", dosage: "", duration: "" }]);
  const [notes, setNotes] = useState("");
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleMedicineChange = (index, field, value) => {
    setMedicines((prev) => {
      const next = [...prev];
      next[index] = { ...next[index], [field]: value };
      return next;
    });
  };

  const addMedicineRow = () => {
    setMedicines((prev) => [...prev, { name: "", dosage: "", duration: "" }]);
  };

  const removeMedicineRow = (index) => {
    setMedicines((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async () => {
    setError(null);
    setSuccess(null);

    if (medicines.length === 0 || medicines.some((m) => !m.name || !m.dosage || !m.duration)) {
      setError("Please fill in all medicine fields.");
      return;
    }

    setLoading(true);

    const response = await addPrescription(appointmentId, { medicines, notes });

    setLoading(false);

    if (response.error) {
      setError(response.error);
    } else {
      setSuccess("Prescription added successfully.");
      setTimeout(() => navigate("/main/doctor-queue"), 1200);
    }
  };

  return (
    <Box>
      <Typography variant="h5" sx={{ mb: 2 }}>
        Add Prescription
      </Typography>

      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
      {success && <Alert severity="success" sx={{ mb: 2 }}>{success}</Alert>}

      <Card sx={{ p: 2 }}>
        <CardContent>
          {medicines.map((medicine, index) => (
            <Grid container spacing={2} key={index} sx={{ mb: 2 }}>
              <Grid item xs={12} md={4}>
                <TextField
                  label="Medicine"
                  value={medicine.name}
                  onChange={(e) => handleMedicineChange(index, "name", e.target.value)}
                  fullWidth
                />
              </Grid>
              <Grid item xs={12} md={3}>
                <TextField
                  label="Dosage"
                  value={medicine.dosage}
                  onChange={(e) => handleMedicineChange(index, "dosage", e.target.value)}
                  fullWidth
                />
              </Grid>
              <Grid item xs={12} md={3}>
                <TextField
                  label="Duration"
                  value={medicine.duration}
                  onChange={(e) => handleMedicineChange(index, "duration", e.target.value)}
                  fullWidth
                />
              </Grid>
              <Grid item xs={12} md={2} sx={{ display: "flex", alignItems: "center" }}>
                <Button
                  variant="outlined"
                  color="error"
                  onClick={() => removeMedicineRow(index)}
                  disabled={medicines.length === 1}
                >
                  Remove
                </Button>
              </Grid>
            </Grid>
          ))}

          <Button variant="text" onClick={addMedicineRow} sx={{ mb: 2 }}>
            + Add Another Medicine
          </Button>

          <TextField
            label="Notes"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            fullWidth
            multiline
            rows={3}
            sx={{ mb: 2 }}
          />

          <Button variant="contained" onClick={handleSubmit} disabled={loading}>
            {loading ? "Saving..." : "Save Prescription"}
          </Button>
        </CardContent>
      </Card>
    </Box>
  );
}

export default AddPrescription;
