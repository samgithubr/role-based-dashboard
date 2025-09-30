// src/routes/protectedRoutes.ts
import DashboardPage from "../pages/Dashboard";
import ReportsPage from "../pages/Reports";
import SettingsPage from "../pages/Settings";
import AdminPage from "../pages/Admin";
import ManagerPage from "../pages/Manager";
import UserListsPage from "../pages/UsersListPage";
import PracticeLoginPage from "../pages/PracticeLoginPage";

export const protectedRoutes = [
  {
    path: "/admin",
    element: <AdminPage />,
    requiredPermission: "admin",
  },
  {
    path: "/dashboard",
    element: <DashboardPage />,
    requiredPermission: "dashboard",
  },
  {
    path: "/reports",
    element: <ReportsPage />,
    requiredPermission: "reports",
  },
  {
    path: "/settings",
    element: <SettingsPage />,
    requiredPermission: "settings",
  },
  {
    path: "/users",
    element: <ManagerPage />,
    requiredPermission: "users",
  },
  {
    path: "/UserLists",
    element: <UserListsPage />,
    requiredPermission: "UserLists",
  },
  {
    path: "/PracticeLogin",
    element: <PracticeLoginPage />,
    requiredPermission: "PracticeLogin",
  },
];
