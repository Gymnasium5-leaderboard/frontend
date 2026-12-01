import { jwtDecode } from "jwt-decode";

export function isTokenValid(token: string): boolean {
  if (!token) return false;

  try {
    const decoded = jwtDecode(token);

    if (!decoded.exp) return true;

    const currentTime = Math.floor(Date.now() / 1000);

    return decoded.exp > currentTime;
  } catch (error) {
    console.error("Ошибка парсинга JWT:", error);
    return false;
  }
}
