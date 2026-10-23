import { RegisterCredentials, User } from "@/types/auth";

const API_URL = (
  process.env.NEXT_PUBLIC_API_URL ||
  process.env.NEXT_PUBLIC_BASE_URL ||
  "http://localhost:8000"
).replace(/\/+$/, "");

export default async function registerUser(
  credentials: RegisterCredentials,
): Promise<User> {
  const response = await fetch(`${API_URL}/api/auth/register`, {
    method: "POST",
    headers: {
      "Content-type": "application/json",
    },
    credentials: "include",
    body: JSON.stringify(credentials),
  });
  const data = await response.json();

  if (!response.ok) {
    throw new Error("Registration failed");
  }
  return data;
}
