import React, { useState } from "react";
import { styled, alpha } from "@mui/material/styles";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import Avatar from "@mui/material/Avatar";
import Badge from "@mui/material/Badge";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import InputBase from "@mui/material/InputBase";
import Box from "@mui/material/Box";

import MenuIcon from "@mui/icons-material/Menu";
import NotificationsIcon from "@mui/icons-material/Notifications";
import SearchIcon from "@mui/icons-material/Search";
import { Logout } from "@mui/icons-material";
import { useAuth } from "../context/AuthContext";

// ---------------- Types ----------------
type ModernAppBarProps = {
  handleDrawerToggle: () => void;
};

// ---------------- Styled Components ----------------
const CustomAppBar = styled(AppBar)(({ theme }) => ({
  background:
    theme.palette.mode === "dark"
      ? "linear-gradient(90deg, #1f1f2f 0%, #3b3b5a 100%)"
      : "linear-gradient(90deg, #4b6cb7 0%, #182848 100%)",
  boxShadow: "0px 4px 12px rgba(0,0,0,0.1)",
  zIndex: theme.zIndex.drawer + 1,
}));

const CustomToolbar = styled(Toolbar)({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
});

const Title = styled(Typography)({
  fontWeight: 700,
  fontSize: "1.5rem",
});

const IconsWrapper = styled(Box)({
  display: "flex",
  alignItems: "center",
  gap: "16px",
});

// Search bar styling
const Search = styled("div")(({ theme }) => ({
  position: "relative",
 
  borderRadius: theme.shape.borderRadius,
  backgroundColor: alpha(theme.palette.common.white, 0.15),
  "&:hover": {
    backgroundColor: alpha(theme.palette.common.white, 0.25),
  },
  
  width: "100%",
  maxWidth: 400,
  
}));

const SearchIconWrapper = styled("div")(({ theme }) => ({
  padding: theme.spacing(0, 2),
  height: "100%",
  position: "absolute",
 
  pointerEvents: "none",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
}));

const StyledInputBase = styled(InputBase)(({ theme }) => ({
  color: "inherit",
  width: "100%",
  paddingLeft: `calc(1em + ${theme.spacing(4)})`,
}));

// ---------------- Component ----------------
const ModernAppBar: React.FC<ModernAppBarProps> = ({ handleDrawerToggle }) => {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);

  const handleProfileClick = (event: React.MouseEvent<HTMLElement>) => {
    console.log("event : ", event.currentTarget)
    setAnchorEl(event.currentTarget);
  };

  const {logout} = useAuth();

  const handleClose = () => {
    setAnchorEl(null);
    
     
  };

  const handleLogout = () => {
    setAnchorEl(null);
    logout();
  }

  return (
    <CustomAppBar position="fixed">
      <CustomToolbar>
        {/* Left: Menu Icon + Title */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 2 ,flexGrow:1}}>
          <IconButton
            color="inherit"
            edge="start"
            onClick={handleDrawerToggle}
            sx={{ display: { sm: "none" } }}
          >
            <MenuIcon />
          </IconButton>
          <Title variant="h6" noWrap>
            Dashboard
          </Title>
          
           <Search>
          <SearchIconWrapper>
            <SearchIcon />
          </SearchIconWrapper>
          <StyledInputBase placeholder="Search…" inputProps={{ "aria-label": "search" }} />
        </Search>

        </Box>

        {/* Center: Search Bar */}
       

        {/* Right: Notifications + Avatar */}
        <IconsWrapper>
          <IconButton color="inherit">
            <Badge badgeContent={3} color="error">
              <NotificationsIcon />
            </Badge>
          </IconButton>

          <IconButton color="inherit" onClick={handleProfileClick}>
            <Avatar alt="User Name" src="/avatar.png" />
          </IconButton>

          <Menu
            anchorEl={anchorEl}
            open={open}
            onClose={handleClose}
            anchorOrigin={{
              vertical: "bottom",
              horizontal: "right",
            }}
            transformOrigin={{
              vertical: "top",
              horizontal: "right",
            }}
          >
            <MenuItem onClick={handleClose}>Profile</MenuItem>
            <MenuItem onClick={handleClose}>Settings</MenuItem>
            <MenuItem onClick={handleLogout}>Logout</MenuItem>
          </Menu>
        </IconsWrapper>
      </CustomToolbar>
    </CustomAppBar>
  );
};

export default ModernAppBar;
