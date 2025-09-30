// // src/api/auth.ts
// import { AuthResponse, User } from "../types/auth";

// export const loginUser = async (email: string, password: string): Promise<AuthResponse> => {
//   await new Promise((resolve) => setTimeout(resolve, 500));

//   // Fake users with different roles
//   const users: User[] = [
//     { id: "1", name: "Admin User", email: "admin@example.com", role: "admin" },
//     { id: "2", name: "Manager User", email: "manager@example.com", role: "manager" },
//     { id: "3", name: "Employee User", email: "employee@example.com", role: "employee" },
//   ];

//   const user = users.find((u) => u.email === email);

//   if (user && password === "123456") {
//     return { user, token: "fake-jwt-token" };
//   }

//   throw new Error("Invalid credentials");
// };
