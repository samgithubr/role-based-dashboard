// src/App.tsx
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";

import DashboardLayout from "./components/DashboardLayout";
import UnauthorizedPage from "./pages/Unauthorized";
import ProtectedRoute from "./components/ProtectedRoute";
import LoginPage from "./pages/Loginpage";

import { protectedRoutes } from "./routes/protectedRoutes";
import PublicRoute from "./components/PublicRoute";

const App: React.FC = () => {





  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Public Routes */}
          <Route
            path="/"
            element={
              <PublicRoute>
                <LoginPage />
              </PublicRoute>
            }
          />
          <Route path="/unauthorized" element={<UnauthorizedPage />} />

          {/* Protected Routes inside DashboardLayout */}
          <Route
            element={
              <ProtectedRoute>
                <DashboardLayout />
              </ProtectedRoute>
            }
          >
            {protectedRoutes.map(({ path, element, requiredPermission }) => (
              <Route
                key={path}
                path={path}
                element={
                  <ProtectedRoute requiredPermission={requiredPermission}>
                    {element}
                  </ProtectedRoute>
                }
              />
            ))}
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
};

export default App;
