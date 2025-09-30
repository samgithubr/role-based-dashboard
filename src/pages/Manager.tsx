// src/pages/Manager.tsx
// import React from "react";

// const ManagerPage: React.FC = () => {
//   return <div>Manager Dashboard - Only accessible by manager/admin users</div>;
// };

// export default ManagerPage;

import React, { useEffect, useState } from "react";
import { getUsers } from "../services/userService";
import type { User } from "../types/user";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  CircularProgress,
  Typography,
  TextField,
  Box,
  Button,
} from "@mui/material";

const ManagerPage: React.FC = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  // Pagination state
  const [page, setPage] = useState<number>(0);
  const [rowsPerPage, setRowsPerPage] = useState<number>(5);

  // Search state
  const [searchQuery, setSearchQuery] = useState<string>("");

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const data = await getUsers();
        setUsers(data);
      } catch (error) {
        console.error("Failed to fetch users:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  // Filter users by search query
  const filteredUsers = users.filter((user) =>
    [user.name, user.email]
      .join(" ")
      .toLowerCase()
      .includes(searchQuery.toLowerCase())
  );

  const totalPages = Math.ceil(filteredUsers.length / rowsPerPage);

  const paginatedUsers = filteredUsers.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage
  );

  const handlePrevPage = () => setPage((prev) => Math.max(prev - 1, 0));
  const handleNextPage = () => setPage((prev) => Math.min(prev + 1, totalPages - 1));
  const handleRowsPerPageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setRowsPerPage(parseInt(e.target.value, 10));
    setPage(0);
  };

  const handlePageClick = (pageNumber: number) => setPage(pageNumber);

  if (loading) {
    return (
      <div style={{ textAlign: "center", marginTop: "50px" }}>
        <CircularProgress />
      </div>
    );
  }

  if (users.length === 0) {
    return (
      <Typography variant="h6" align="center" sx={{ mt: 5 }}>
        No users found.
      </Typography>
    );
  }

  // Pagination logic for max 5 page numbers
  const maxPageNumbers = 5;
  let startPage = Math.max(0, page - Math.floor(maxPageNumbers / 2));
  let endPage = Math.min(totalPages, startPage + maxPageNumbers);
  if (endPage - startPage < maxPageNumbers) {
    startPage = Math.max(0, endPage - maxPageNumbers);
  }
  const pageNumbers = Array.from({ length: endPage - startPage }, (_, i) => startPage + i);

  return (
    <Paper sx={{ mt: 3, p: 3, borderRadius: 3, boxShadow: "0px 4px 20px rgba(0,0,0,0.1)" }}>
      {/* Heading */}
      <Typography variant="h5" sx={{ fontWeight: 600 }}>
        All Users
      </Typography>

      {/* Top Bar: Search */}
      <Box sx={{ mb: 2, display: "flex", justifyContent: "flex-end" }}>
        <TextField
          label="Search users..."
          variant="outlined"
          size="small"
          value={searchQuery}
          onChange={(e) => {
            setSearchQuery(e.target.value);
            setPage(0); // reset to first page on search
          }}
        />
      </Box>

      {/* Table */}
      <TableContainer>
        <Table sx={{ minWidth: 650, borderRadius: 2 }}>
          <TableHead>
            <TableRow sx={{ backgroundColor: "#f5f5f5" }}>
              <TableCell sx={{ fontWeight: 600 }}>ID</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Name</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Email</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {paginatedUsers.map((user, index) => (
              <TableRow
                key={user.id}
                hover
                sx={{
                  backgroundColor: index % 2 === 0 ? "#fff" : "#f9f9f9",
                  cursor: "pointer",
                }}
              >
                <TableCell>{user.id}</TableCell>
                <TableCell>{user.name}</TableCell>
                <TableCell>{user.email}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Bottom Pagination */}
      <Box
        sx={{
          mt: 2,
          display: "flex",
          justifyContent: "flex-end",
          alignItems: "center",
          gap: 1,
        }}
      >
        <Button onClick={handlePrevPage} disabled={page === 0}>
          Previous
        </Button>

        {pageNumbers.map((num) => (
          <Button
            key={num}
            variant={num === page ? "contained" : "outlined"}
            color={num === page ? "primary" : "inherit"}
            onClick={() => handlePageClick(num)}
          >
            {num + 1}
          </Button>
        ))}

        <Button onClick={handleNextPage} disabled={page >= totalPages - 1}>
          Next
        </Button>
      </Box>
    </Paper>
  );
};

export default ManagerPage;
