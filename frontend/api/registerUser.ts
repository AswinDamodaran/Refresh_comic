import { RegisterCredentials, User } from "@/types/auth";
import { apiPath } from "./apiUrl";
import toast from "react-hot-toast";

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
  const data = await response.json().catch(() => null);

  if (!response.ok) {
    const message =
      data?.detail ?? data?.details ?? data?.message ?? "Registration failed. Please try again.";
    const errorMessage = Array.isArray(message)
      ? message.map((item: { msg?: string }) => item.msg).filter(Boolean).join(" ")
      : String(message);
    throw new Error(errorMessage);
  }
  toast.success("Account created. You can now sign in.");
  return data;
}
