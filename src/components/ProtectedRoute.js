import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthProvider";
import { useEffect } from "react";

function ProtectedRoute({children, allowedRoles=[]}){
     const navigate=useNavigate();
     const {loading,isAuthenticated,user}=useAuth();

    useEffect(()=>{
        if(!isAuthenticated){
            navigate("/login");
        }

        if (allowedRoles.length > 0 && !allowedRoles.includes(user?.role)) {
      navigate("/main/dashboard");
    }
    },[isAuthenticated,user,navigate,allowedRoles]);

    if(loading){
        return <h1>Loding....</h1>
    }

    return children;
}

export default ProtectedRoute;