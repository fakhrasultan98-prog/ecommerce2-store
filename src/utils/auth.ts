// src/utils/auth.ts

export const ADMIN_EMAIL = "admin@noore.com";
export const ADMIN_PASSWORD = "123456";

export const loginAdmin = (email: string, password: string): boolean => {
  if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
    localStorage.setItem("isAdmin", "true");
    return true;
  }
  return false;
};

export const logoutAdmin = () => {
  localStorage.removeItem("isAdmin");
};

export const isAdminLoggedIn = (): boolean => {
  if (typeof window === "undefined") return false;
  return localStorage.getItem("isAdmin") === "true";
};
