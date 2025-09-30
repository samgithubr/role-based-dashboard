import React from "react";
import {
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
  Box,
} from "@mui/material";
import DashboardIcon from "@mui/icons-material/Dashboard";
import PeopleIcon from "@mui/icons-material/People";
import BarChartIcon from "@mui/icons-material/BarChart";
import SettingsIcon from "@mui/icons-material/Settings";
import { useAuth } from "../context/AuthContext";
import { rolePermissions } from "../constants/permissions";
import { useNavigate, useLocation } from "react-router-dom";

interface SidebarProps {
  mobileOpen: boolean;
  handleDrawerToggle: () => void;
}

const drawerWidth = 240;

const Sidebar: React.FC<SidebarProps> = ({ mobileOpen, handleDrawerToggle }) => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const menuItems = [
    { label: "Dashboard", permission: "dashboard", path: "/dashboard", icon: <DashboardIcon fontSize="small"/> },
    { label: "Users", permission: "users", path: "/users", icon: <PeopleIcon fontSize="small"/> },
    { label: "Reports", permission: "reports", path: "/reports", icon: <BarChartIcon fontSize="small"/> },
    { label: "Settings", permission: "settings", path: "/settings", icon: <SettingsIcon fontSize="small"/> },
  ];

  const visibleMenuItems = menuItems.filter(
    (item) => user && rolePermissions[user.role].includes(item.permission)
  );

  const drawerContent = (
    <Box sx={{ width: drawerWidth }}>
      <Box sx={{ p: 2, textAlign: "center" }}>
        <Typography variant="h6" sx={{ fontWeight: "bold" }}>My Dashboard</Typography>
      </Box>

      <List>
        {visibleMenuItems.map((item) => {
          const selected = location.pathname === item.path;
          return (
            <ListItemButton
              key={item.label}
              onClick={() => navigate(item.path)}
              sx={{
                borderRadius: 1,
                mb: 0.3,
                bgcolor: selected ? "primary.main" : "transparent",
                color: selected ? "white" : "text.primary",
                "&:hover": { bgcolor: selected ? "primary.dark" : "action.hover" },
                transition: "all 0.3s ease",
              }}
            >
              <ListItemIcon sx={{ color: selected ? "white" : "text.secondary", minWidth: 40 }}>
                {item.icon}
              </ListItemIcon>
              <ListItemText primary={item.label} primaryTypographyProps={{ fontWeight: selected ? "bold" : "medium" }} />
            </ListItemButton>
          );
        })}
      </List>
    </Box>
  );

  return (
    <nav>
      <Drawer
        variant="permanent"
        sx={{
          display: { xs: "none", sm: "block" },
          "& .MuiDrawer-paper": {
            width: drawerWidth,
            boxSizing: "border-box",
            bgcolor: "background.paper",
            borderRight: "1px solid #e0e0e0",
          },
        }}
        open
      >
        {drawerContent}
      </Drawer>

      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        ModalProps={{ keepMounted: true }}
        sx={{
          display: { xs: "block", sm: "none" },
          "& .MuiDrawer-paper": { width: drawerWidth, boxSizing: "border-box" },
        }}
      >
        {drawerContent}
      </Drawer>
    </nav>
  );
};

export default Sidebar;
