import { RegisterCredentials, User } from "@/types/auth";
import { apiPath } from "./apiUrl";

export default async function registerUser(
  credentials: RegisterCredentials,
): Promise<User> {
  const response = await fetch(apiPath("auth/register"), {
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
