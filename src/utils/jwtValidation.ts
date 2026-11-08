import { jwtDecode } from "jwt-decode";

/**
 * Проверяет, валиден ли JWT токен по структуре и сроку действия (на клиенте).
 * @param {string} token - Строка токена.
 * @returns {boolean} true, если токен еще живой; false, если протух или сломан.
 */

export function isTokenValid(token: string): boolean {
  if (!token) return false;

  try {
    // Декодируем payload без проверки подписи
    const decoded = jwtDecode(token);

    // Проверяем наличие поля exp (время истечения в секундах)
    if (!decoded.exp) return true; // Если exp нет, считаем условно валидным

    const currentTime = Math.floor(Date.now() / 1000); // Текущее время в секундах

    // Если текущее время больше времени истечения — токен скомпрометирован/просрочен
    return decoded.exp > currentTime;
  } catch (error) {
    console.error("Ошибка парсинга JWT:", error);
    return false; // Токен поврежден
  }
}
