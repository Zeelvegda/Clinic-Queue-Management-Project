import { useState } from "react";
import { Outlet, useNavigate, useLocation } from "react-router-dom";
import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Drawer,
  List,
  ListItemButton,
  ListItemText,
  Box,
  Button,
  ListItemIcon,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import GridViewIcon from "@mui/icons-material/GridView";
import EventIcon from "@mui/icons-material/Event";
import LocalHospitalIcon from "@mui/icons-material/LocalHospital";
import PeopleIcon from "@mui/icons-material/People";

import { logoutService } from "../services/authService";
import { useAuth } from "../context/AuthProvider";

function Layout() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logoutAuth } = useAuth();

  const handleDrawerToggle = () => {
    setDrawerOpen(!drawerOpen);
  };

  const handleLogout = () => {
    logoutService();
    logoutAuth();
    navigate("/login");
  };

  const getMenuItems = () => {
    switch (user?.role) {
      case "patient":
        return [
          { text: "Dashboard", icon: <GridViewIcon />, path: "/main/dashboard" },
          { text: "Book Appointment", icon: <EventIcon />, path: "/main/book" },
          { text: "My Appointments", icon: <EventIcon />, path: "/main/my-appointments" },
        ];

      case "doctor":
        return [
          { text: "Dashboard", icon: <GridViewIcon />, path: "/main/dashboard" },
          { text: "Doctor Queue", icon: <LocalHospitalIcon />, path: "/main/doctor-queue" },
        ];

      case "receptionist":
        return [
          { text: "Dashboard", icon: <GridViewIcon />, path: "/main/dashboard" },
          { text: "Daily Queue", icon: <EventIcon />, path: "/main/queue" },
        ];

      case "admin":
        return [
          { text: "Dashboard", icon: <GridViewIcon />, path: "/main/dashboard" },
          { text: "Users", icon: <PeopleIcon />, path: "/main/users" },
        ];

      default:
        return [
          { text: "Dashboard", icon: <GridViewIcon />, path: "/main/dashboard" },
        ];
    }
  };

  const menuItems = getMenuItems();

  return (
    <Box sx={{ display: "flex" }}>
      

      <AppBar position="fixed">
        <Toolbar>
          <IconButton
            edge="start"
            color="inherit"
            onClick={handleDrawerToggle}
            sx={{ mr: 2 }}
          >
            <MenuIcon />
          </IconButton>

          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            Welcome, {user?.name || "User"} ({user?.role})
          </Typography>

          <Button color="inherit" onClick={handleLogout}>
            Logout
          </Button>
        </Toolbar>
      </AppBar>

      <Drawer
        variant="temporary"
        open={drawerOpen}
        onClose={handleDrawerToggle}
        sx={{
          "& .MuiDrawer-paper": { width: 240 },
        }}
      >
        <List>
          {menuItems.map((item) => (
            <ListItemButton
              key={item.text}
              selected={location.pathname === item.path}
              onClick={() => {
                navigate(item.path);
                setDrawerOpen(false);
              }}
            >
              <ListItemIcon>{item.icon}</ListItemIcon>
              <ListItemText primary={item.text} />
            </ListItemButton>
          ))}
        </List>
      </Drawer>

      <Box
        component="main"
        sx={{ flexGrow: 1, p: 3, mt: 8, width: "100%" }}
      >
        <Outlet />
      </Box>
    </Box>
  );
}

export default Layout;