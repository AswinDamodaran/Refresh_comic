import type { LoginCredentials, LoginResponse } from "@/types/auth";
import { apiPath } from "./apiUrl";
import toast from "react-hot-toast";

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
    const errorMessage = data?.details || "Invalid email or password";
    toast.error(errorMessage);
    throw new Error(errorMessage);
  }
  toast.success("Login Successful ");
  return data;
}
