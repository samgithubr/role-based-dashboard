// src/constants/permissions.ts
export const rolePermissions: Record<string, string[]> = {
    admin: ["dashboard", "users", "reports", "settings","UserLists","PracticeLogin"],
    manager: ["dashboard", "reports","PracticeLogin"],
    user: ["dashboard","PracticeLogin"],
  };
  