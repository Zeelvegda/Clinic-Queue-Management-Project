// import { Box, Typography, Card, CardContent, Button } from "@mui/material";
// import { useNavigate } from "react-router-dom";

// function PatientDashboard() {
//   const navigate = useNavigate();

//   return (
//     <Box>
//       <Typography variant="h5" sx={{ mb: 2, fontWeight: "bold" }}>
//         Patient Dashboard
//       </Typography>

//       <Card sx={{ maxWidth: 700, p: 2 }}>
//         <CardContent>
//           <Typography variant="h6">Welcome</Typography>

//           <Typography sx={{ mt: 1 }} color="text.secondary">
//             Use the menu to book an appointment, view your appointments,
//             prescriptions, or medical reports.
//           </Typography>

//           <Box sx={{ mt: 3, display: "flex", gap: 2 }}>
//             <Button variant="contained" onClick={() => navigate("/main/book")}>
//               Book Appointment
//             </Button>

//             <Button variant="outlined" onClick={() => navigate("/main/my-appointments")}>
//               My Appointments
//             </Button>

//             <Button variant="outlined" onClick={() => navigate("/main/prescriptions")}>
//               My Prescriptions
//             </Button>

//             <Button variant="outlined" onClick={() => navigate("/main/reports")}>
//               My Reports
//             </Button>
//           </Box>
//         </CardContent>
//       </Card>
//     </Box>
//   );
// }

// export default PatientDashboard;


import { useAuth } from "../../context/AuthProvider";
import { useNavigate } from "react-router-dom";
import {
  
    Typography,
    Button,
    Container,
    Card,
    CardContent,
    CardActions
} from "@mui/material";

function PatientDashboard(){
    const {user}=useAuth();
    const navigate=useNavigate();
    return(
        <>
         <Container>
                 <Typography
                        component="h2"
                        variant="h6"
                        align="center"
                        color="textSecondary"
                        gutterBottom
                    >
                        Patient Dashboard
                    </Typography>
        
                  <Card sx={{ minWidth: 275, mb: 2 }}>
              <CardContent>
                <Typography variant="h6" component="div">
                  Welcome! {user.name}
                </Typography>
               
              </CardContent>
              <CardActions>
                <Button size="small" variant="outlined" onClick={()=>navigate("/main/book")}>Book Appointment</Button>
                <Button size="small" variant="outlined" onClick={()=>navigate("/main/my-appointments")}>My Appointments</Button>
                <Button size="small" variant="outlined" onClick={()=>navigate("/main/prescriptions")}>My Prescriptions</Button>
                <Button size="small" variant="outlined" onClick={()=>navigate("/main/reports")}>My Reports</Button>
              </CardActions>
            </Card>
          
        
              </Container>
                 
        </>
    )
}

export default PatientDashboard;