import {
  Box,
  Typography,
  Card,
  CardContent,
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
import { getMyPrescriptions } from "../../services/patientService";

function MyPrescriptions() {
  const [data, setData] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    setError(null);
    const res = await getMyPrescriptions();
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
        My Prescriptions
      </Typography>

      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

      {loading ? (
        <Typography>Loading...</Typography>
      ) : data.length === 0 ? (
        <Typography>No prescriptions yet.</Typography>
      ) : (
        <Box>
          {data.map((item, i) => (
            <Card key={i} sx={{ mb: 2 }}>
              <CardContent>
                <Typography variant="h6" sx={{ mb: 1 }}>
                  Prescription #{i + 1}
                </Typography>
                <Typography sx={{ mb: 1 }}>
                  <strong>Doctor:</strong> {item.doctor?.name || "-"}
                </Typography>
                <Typography sx={{ mb: 1 }}>
                  <strong>Appointment:</strong> {item.appointment?.appointmentDate || "-"}
                </Typography>
                <Typography sx={{ mb: 2 }}>
                  <strong>Notes:</strong> {item.notes || "-"}
                </Typography>

                <Typography variant="subtitle2" sx={{ mb: 1, fontWeight: "bold" }}>
                  Medicines:
                </Typography>

                {item.medicines && item.medicines.length > 0 ? (
                  <TableContainer>
                    <Table size="small">
                      <TableHead>
                        <TableRow sx={{ backgroundColor: "#f5f5f5" }}>
                          <TableCell><strong>Medicine</strong></TableCell>
                          <TableCell><strong>Dosage</strong></TableCell>
                          <TableCell><strong>Duration</strong></TableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {item.medicines.map((med, idx) => (
                          <TableRow key={idx}>
                            <TableCell>{med.name}</TableCell>
                            <TableCell>{med.dosage}</TableCell>
                            <TableCell>{med.duration}</TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </TableContainer>
                ) : (
                  <Typography>No medicines prescribed.</Typography>
                )}
              </CardContent>
            </Card>
          ))}
        </Box>
      )}
    </Box>
  );
}

export default MyPrescriptions;