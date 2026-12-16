import type { LoginResponseData } from "../types/Login";
import type { ChangePassword } from "../types/owner";

const API_URL = "https://backend-oksc.onrender.com/api/";

export async function changePassword(
  data: ChangePassword,
): Promise<LoginResponseData | string | null> {
  const response = await fetch(`${API_URL}owner/me/password`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      credentials: "include",
      Authorization: `Bearer ${data.accessToken}`,
    },
    body: JSON.stringify({
      currentPassword: data.currentPassword,
      password: data.password,
    }),
  });

  return response.json()
}
