import {
  Alert,
  Box,
  Button,
  Container,
  TextField,
  Typography
} from "@mui/material";

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthProvider";
import { loginService } from "../services/authService";

function Login() {
  const [data, setData] = useState({
    email: "",
    password: ""
  });

  const [error, setError] = useState(null);
  const navigate = useNavigate();
  const { loginAuth } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const response = await loginService(data);

    if (response.error) {
      setError(response.error);
    } else {
      loginAuth(response.user);
      navigate("/main/dashboard");
    }
  };

  return (

    <Container maxWidth="sm">

      <Typography variant="h5" align="center" sx={{ mt: 5 }}>
        Clinic Queue Login
      </Typography>

      {error && <Alert severity="error">{error}</Alert>}

      <Box component="form" onSubmit={handleSubmit} sx={{ mt: 3 }}>

        <TextField
          label="Email"
          fullWidth
          required
          margin="normal"
          onChange={(e) =>
            setData({ ...data, email: e.target.value })
          }
        />

        <TextField
          label="Password"
          type="password"
          fullWidth
          required
          margin="normal"
          onChange={(e) =>
            setData({ ...data, password: e.target.value })
          }
        />

        <Button
          type="submit"
          variant="contained"
          fullWidth
          sx={{ mt: 2 }}
        >
          Login
        </Button>

      </Box>

    </Container>

  );
}

export default Login;





