import { useAuth } from "../../context/AuthProvider";
import { useNavigate } from "react-router-dom";
import { Typography, Button, Container, Card, CardContent, CardActions } from "@mui/material";

function DoctorDashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();

  return (
    <Container>
      <Typography component="h2" variant="h6" align="center" color="textSecondary" gutterBottom>
        Doctor Dashboard
      </Typography>

      <Card sx={{ minWidth: 275, mb: 2 }}>
        <CardContent>
          <Typography variant="h6" component="div">
            Welcome Dr. {user?.name}
          </Typography>
          <Typography sx={{ mt: 1 }} color="text.secondary">
            Use the menu or buttons below to view your queue and add prescriptions/reports.
          </Typography>
        </CardContent>
        <CardActions>
          <Button size="small" variant="outlined" onClick={() => navigate("/main/doctor-queue")}>View Today's Queue</Button>
        </CardActions>
      </Card>
    </Container>
  );
}

export default DoctorDashboard;
