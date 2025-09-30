// src/components/Navbar.tsx
import React from "react";
import { AppBar, Toolbar, IconButton, Typography } from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import ModernAppBar from "./ModernAppBar";

interface NavbarProps {
  handleDrawerToggle: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ handleDrawerToggle }) => {
  return (
     <ModernAppBar handleDrawerToggle={handleDrawerToggle} />
  );
};

export default Navbar;
