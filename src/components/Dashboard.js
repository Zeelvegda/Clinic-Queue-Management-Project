// import { useEffect } from "react";
// import { useNavigate } from "react-router-dom";
// import { useAuth } from "../context/AuthProvider";

// function Dashboard(){
//    const {user}=useAuth();
//    console.log(user);

//     return(
//        <>
//        <h1>welcome</h1>
//        <h1>Dashboard - {user?.name}</h1>
//        <p>Role: {user?.role}</p>
//        <p>Clinic ID: {user?.clinicId}</p>
//        </>
//     );
// }

// export default Dashboard; 



import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthProvider";
import {
  
    Typography,
    Button,
    Container,
    Card,
    CardContent,
    CardActions
} from "@mui/material";
import { api } from "../services/api";
import AdminDashboard from "./AdminDashboard";
import PatientDashboard from "./PatientDashboard";

function Dashboard() {
  const {user,isAdmin, isReceptionist,isPatient,isDoctor} = useAuth();
    const navigate = useNavigate();
    const [data, setData] = useState({});
   

    return (
      <Container>
        {isAdmin && <AdminDashboard/>}
        {isPatient && <PatientDashboard/>}

      </Container>
         
  
       
    );
}
export default Dashboard