// src/types/auth.ts
export type Role = "admin" | "manager" | "user";

 
export interface User {
    id: string;
    name: string;
    role: "admin" | "manager" | "user";
  }
  
export interface AuthResponse {
  user: User;
  token: string;
}
