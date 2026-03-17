import { useAuth } from "../../context/AuthProvider";
import { useNavigate } from "react-router-dom";
import { Typography, Button, Container, Card, CardContent, CardActions } from "@mui/material";

function ReceptionDashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();

  return (
    <Container>
      <Typography component="h2" variant="h6" align="center" color="textSecondary" gutterBottom>
        Receptionist Dashboard
      </Typography>

      <Card sx={{ minWidth: 275, mb: 2 }}>
        <CardContent>
          <Typography variant="h6" component="div">
            Welcome {user?.name}
          </Typography>
          <Typography sx={{ mt: 1 }} color="text.secondary">
            Use the menu or button below to manage today's queue.
          </Typography>
        </CardContent>
        <CardActions>
          <Button size="small" variant="outlined" onClick={() => navigate("/main/queue")}>View Queue</Button>
        </CardActions>
      </Card>
    </Container>
  );
}

export default ReceptionDashboard;
