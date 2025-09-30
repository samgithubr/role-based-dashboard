import apiClient from "./apiClient";
import type { User } from "../types/user";
import type { Customers } from "../types/Customer";

export const getUsers = async (): Promise<User[]> => {
  const res = await apiClient.get<User[]>("/users");
  return res.data;
};

export const getCustomers = async (): Promise<Customers[]> =>{
   return []
}
