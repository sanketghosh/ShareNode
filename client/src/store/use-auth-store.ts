// packages
import { create } from "zustand";

// local modules
import { decodeToken, getToken, removeToken, setToken } from "@/lib/auth";

type User = {
  email: string;
};

type AuthStateType = {
  token: string | null;
  user: User | null;
  isAuthenticated: boolean;

  login: (token: string) => void;
  logout: () => void;
  initializeAuth: () => void;
};

export const useAuthStore = create<AuthStateType>((set) => ({
  token: null,
  user: null,
  isAuthenticated: false,

  login: (token) => {
    setToken(token);
    const decoded = decodeToken();

    set({
      token,
      user: {
        email: decoded?.sub!,
      },
      isAuthenticated: true,
    });
  },

  logout: () => {
    removeToken();
    set({
      token: null,
      user: null,
      isAuthenticated: false,
    });
  },

  initializeAuth: () => {
    const token = getToken();
    if (!token) return;

    const decoded = decodeToken();
    if (!decoded) return;

    set({
      token,
      user: {
        email: decoded?.sub!,
      },
      isAuthenticated: true,
    });
  },
}));
