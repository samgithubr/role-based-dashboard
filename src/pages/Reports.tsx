 // src/pages/Reports.tsx
 import React from "react";
 import { Typography, Paper, Box } from "@mui/material";
 
 const ReportsPage: React.FC = () => (
   <>
     <Typography variant="h4" gutterBottom>
       Reports
     </Typography>
 
     <Box sx={{ display: "flex", flexWrap: "wrap", gap: 2 }}>
       <Paper sx={{ p: 3, flex: "1 1 300px" }}>📑 Monthly Report</Paper>
       <Paper sx={{ p: 3, flex: "1 1 300px" }}>📊 Annual Report</Paper>
     </Box>
   </>
 );
 
 export default ReportsPage;
 