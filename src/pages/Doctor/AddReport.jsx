import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Box, Typography, Card, CardContent, TextField, Button, Alert } from "@mui/material";
import { addReport } from "../../services/doctorService";

function AddReport() {
  const { appointmentId } = useParams();
  const navigate = useNavigate();
    
  const [diagnosis, setDiagnosis] = useState("");
  const [testRecommended, setTestRecommended] = useState("");
  const [remarks, setRemarks] = useState("");
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    setError(null);
    setSuccess(null);

    if (!diagnosis) {
      setError("Diagnosis is required.");
      return;
    }

    setLoading(true);
    const response = await addReport(appointmentId, { diagnosis, testRecommended, remarks });
    setLoading(false);

    if (response.error) {
      setError(response.error);
    } else {
      setSuccess("Report added successfully.");
      setTimeout(() => navigate("/main/doctor-queue"), 1200);
    }
  };

  return (
    <Box>
      <Typography variant="h5" sx={{ mb: 2 }}>
        Add Medical Report
      </Typography>

      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
      {success && <Alert severity="success" sx={{ mb: 2 }}>{success}</Alert>}

      <Card sx={{ p: 2 }}>
        <CardContent>
          <TextField
            label="Diagnosis"
            value={diagnosis}
            onChange={(e) => setDiagnosis(e.target.value)}
            fullWidth
            sx={{ mb: 2 }}
          />

          <TextField
            label="Tests Recommended"
            value={testRecommended}
            onChange={(e) => setTestRecommended(e.target.value)}
            fullWidth
            sx={{ mb: 2 }}
          />

          <TextField
            label="Remarks"
            value={remarks}
            onChange={(e) => setRemarks(e.target.value)}
            fullWidth
            multiline
            rows={3}
            sx={{ mb: 2 }}
          />

          <Button variant="contained" onClick={handleSubmit} disabled={loading}>
            {loading ? "Saving..." : "Save Report"}
          </Button>
        </CardContent>
      </Card>
    </Box>
  );
}

export default AddReport;
