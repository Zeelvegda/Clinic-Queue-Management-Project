import {
  Box,
  Typography,
  Card,
  CardContent,
  Alert
} from "@mui/material";
import { useEffect, useState } from "react";
import { getMyReports } from "../../services/patientService";

function MyReports() {
  const [data, setData] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    setError(null);
    const res = await getMyReports();
    setLoading(false);

    if (res?.error) {
      setError(res.error);
      setData([]);
    } else {
      setData(Array.isArray(res) ? res : []);
    }
  };

  return (
    <Box sx={{ p: 2 }}>
      <Typography variant="h5" sx={{ mb: 2, fontWeight: "bold" }}>
        My Reports
      </Typography>

      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

      {loading ? (
        <Typography>Loading...</Typography>
      ) : data.length === 0 ? (
        <Typography>No reports yet.</Typography>
      ) : (
        <Box>
          {data.map((item, i) => (
            <Card key={i} sx={{ mb: 2 }}>
              <CardContent>
                <Typography variant="h6" sx={{ mb: 1 }}>
                  Report #{i + 1}
                </Typography>
                <Typography sx={{ mb: 1 }}>
                  <strong>Doctor:</strong> {item.doctor?.name || "-"}
                </Typography>
                <Typography sx={{ mb: 1 }}>
                  <strong>Appointment:</strong> {item.appointment?.appointmentDate || "-"}
                </Typography>
                <Typography sx={{ mb: 1 }}>
                  <strong>Diagnosis:</strong> {item.diagnosis || "-"}
                </Typography>
                <Typography sx={{ mb: 1 }}>
                  <strong>Tests Recommended:</strong> {item.testRecommended || "-"}
                </Typography>
                <Typography>
                  <strong>Remarks:</strong> {item.remarks || "-"}
                </Typography>
              </CardContent>
            </Card>
          ))}
        </Box>
      )}
    </Box>
  );
}

export default MyReports;