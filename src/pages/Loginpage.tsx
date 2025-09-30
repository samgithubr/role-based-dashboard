// src/pages/Login.tsx
import React, { useState } from "react";
import { Box, Button, TextField, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

type Role = "admin" | "manager" | "user";

const createUser = (id: string, name: string, role: Role) => ({ id, name, role });

const fakeLoginApi = async (email: string, password: string) => {
  if (email === "admin@test.com" && password === "123")
    return { user: createUser("1", "Admin", "admin"), token: "fake-token" };

  if (email === "manager@test.com" && password === "123")
    return { user: createUser("2", "Manager", "manager"), token: "fake-token" };

  if (email === "user@test.com" && password === "123")
    return { user: createUser("3", "User", "user"), token: "fake-token" };

  throw new Error("Invalid credentials");
};


const LoginPage: React.FC = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const { login } = useAuth();

  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await fakeLoginApi(email, password);
      login(response.user, response.token);

      navigate("/dashboard");
    } catch (err: any) {
      setError(err.message);
    }
  };

  return (
    <Box sx={{ maxWidth: 400, mx: "auto", mt: 10, p: 3, border: "1px solid #ccc", borderRadius: 2 }}>
      <Typography variant="h5" gutterBottom>
        Login
      </Typography>
      <form onSubmit={handleSubmit}>
        <TextField
          fullWidth
          label="Email"
          type="email"
          margin="normal"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <TextField
          fullWidth
          label="Password"
          type="password"
          margin="normal"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        {error && <Typography color="error">{error}</Typography>}
        <Button type="submit" variant="contained" fullWidth sx={{ mt: 2 }}>
          Login
        </Button>
      </form>
    </Box>
  );
};

export default LoginPage;
