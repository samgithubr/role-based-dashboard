// src/components/DashboardLayout.tsx
import React, { useState } from "react";
import { Box, Toolbar } from "@mui/material";
import { Outlet } from "react-router-dom"; // ✅ import Outlet
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";

const drawerWidth = 240;

const DashboardLayout: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const handleDrawerToggle = () => setMobileOpen(!mobileOpen);

 

  return (
    <Box sx={{ display: "flex" }}>
      {/* Navbar */}
      <Navbar handleDrawerToggle={handleDrawerToggle} />

      {/* Sidebar */}
      <Sidebar mobileOpen={mobileOpen} handleDrawerToggle={handleDrawerToggle} />

      {/* Main content */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: 3,
          width: { sm: `calc(100% - ${drawerWidth}px)` },
          ml: { sm: `${drawerWidth}px` },
          mt: "64px",
          minHeight: "100vh",
          backgroundColor: "#f4f6f8",
        }}
      >
        <Toolbar />
        <Outlet /> {/* ✅ This renders nested page content */}
      </Box>
    </Box>
  );
};

export default DashboardLayout;
