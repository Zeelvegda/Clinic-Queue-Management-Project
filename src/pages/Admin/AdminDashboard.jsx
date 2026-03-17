// import { Box, Card, CardContent, Typography, Chip } from "@mui/material";

// function AdminDashboard() {
//   const clinic = {
//     name: "Student 1 Clinic",
//     code: "STUD-01",
//     users: 8,
//     appointments: 5,
//   };

//   return (
//     <Box>
//       <Typography variant="h5" sx={{ mb: 2, fontWeight: "bold" }}>
//         My Clinic
//       </Typography>

//       <Card sx={{ maxWidth: 700, p: 2 }}>
//         <CardContent>
//           <Typography variant="h6">{clinic.name}</Typography>

//           <Box sx={{ mt: 1 }}>
//             <Typography variant="body1">
//               Clinic code:{" "}
//               <Chip label={clinic.code} size="small" color="primary" />
//             </Typography>
//           </Box>

//           <Typography sx={{ mt: 2 }} color="text.secondary">
//             Share this code with patients, doctors, and receptionists so they
//             can register and join your clinic.
//           </Typography>

//           <Typography sx={{ mt: 2 }}>
//             Users: {clinic.users} | Appointments: {clinic.appointments}
//           </Typography>
//         </CardContent>
//       </Card>
//     </Box>
//   );
// }

// export default AdminDashboard;  

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthProvider";
import {
    Typography,
    Button,
    Container,
    Card,
    CardContent,
    CardActions,
    Alert
} from "@mui/material";
import { getClinicInfo } from "../../services/adminService";

function AdminDashboard() {
    const { user } = useAuth();
    const navigate = useNavigate();
    const [data, setData] = useState({});
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchClinic = async () => {
            try {
                const res = await getClinicInfo();
                if (res.error) {
                    setError(res.error);
                    return;
                }
                setData(res);
            } catch (err) {
                console.log(err);
                setError("Failed to fetch clinic info");
            }
        };
        fetchClinic();
    }, []);

    return (
      <Container>
        <Typography
          component="h2"
          variant="h6"
          align="center"
          color="textSecondary"
          gutterBottom
        >
          Clinic Data
        </Typography>

        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}

        <Card sx={{ minWidth: 275, mb: 2 }}>
          <CardContent>
            <Typography variant="h6" component="div">
              {data.name}
            </Typography>
            <Typography color="text.secondary">code: {data.code}</Typography>
            <Typography color="text.secondary">createdAt: {data.createdAt}</Typography>
            <Typography color="text.secondary">userCount: {data.userCount}</Typography>
            <Typography color="text.secondary">
              appointmentCount: {data.appointmentCount}
            </Typography>
            <Typography color="text.secondary">queueCount: {data.queueCount}</Typography>
          </CardContent>
          <CardActions>
            <Button size="small" variant="outlined">
              Edit
            </Button>
            <Button size="small" variant="outlined" color="error">
              Delete
            </Button>
          </CardActions>
        </Card>
      </Container>
    );
}
export default AdminDashboard