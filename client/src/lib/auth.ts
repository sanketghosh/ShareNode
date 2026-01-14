import { jwtDecode } from "jwt-decode";

const TOKEN_KEY = "jwt_token_sharenode";

export type DecodedToken = {
  sub: string;
  exp: number;
};

export const getToken = () => {
  return localStorage.getItem(TOKEN_KEY);
};

export const setToken = (token: string) => {
  localStorage.setItem(TOKEN_KEY, token);
};

export const removeToken = () => {
  localStorage.removeItem(TOKEN_KEY);
};

export const decodeToken = (): DecodedToken | null => {
  const token = getToken();
  if (!token) {
    return null;
  }

  try {
    return jwtDecode<DecodedToken>(token);
  } catch (error) {
    return null;
  }
};

export const isTokenExpired = () => {
  const decoded = decodeToken();
  if (!decoded) return true;

  return decoded.exp * 1000 < Date.now();
};
