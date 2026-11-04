import type { LoginCredentials, LoginResponse } from "@/types/auth";
import { apiPath } from "./apiUrl";

export default async function login(
  credentials: LoginCredentials,
): Promise<LoginResponse> {
  const response = await fetch(apiPath("auth/login"), {
    method: "POST",
    headers: {
      "Content-type": "application/json",
    },
    credentials: "include",
    body: JSON.stringify(credentials),
  });
  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.details || "Invalid email or password");
  }
  return data;
}
