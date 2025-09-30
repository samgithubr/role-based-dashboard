// src/services/apiClient.ts
import axios from "axios";

const apiClient = axios.create({
  baseURL: "https://jsonplaceholder.typicode.com", // your API base URL
  headers: {
    "Content-Type": "application/json",
  },
});

export default apiClient;
