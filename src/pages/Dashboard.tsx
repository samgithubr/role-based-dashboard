import React from "react";
import DashboardLayout from "../components/DashboardLayout";
import { Typography, Paper, Box } from "@mui/material";
import { useNavigate } from "react-router-dom";

const DashboardPage: React.FC = () => {

  const navigate = useNavigate();


  const handleUserClick = () =>{
     navigate("/UserLists")
  }

  const handleSystemStatus =()=>{
    navigate("/PracticeLogin")
  }


return(
  <>
  <Typography variant="h4" gutterBottom>
    Dashboard
  </Typography>

  <Box sx={{ display: "flex", flexWrap: "wrap", gap: 2 }}>
    <Paper sx={{ p: 3, flex: "1 1 300px" }}>📊 Sales Overview</Paper>
    <Paper sx={{ p: 3, flex: "1 1 300px" }} onClick={handleUserClick} >👥 User Statistics</Paper>
    <Paper sx={{ p: 3, flex: "1 1 300px" }} onClick={handleSystemStatus}>⚙️ System Status</Paper>
  </Box>
</>
 );
   
  };


  
  

export default DashboardPage;
