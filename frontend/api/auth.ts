import { User } from "@/types/auth";
import { apiPath } from "./apiUrl";

export async function getCurrentUser(): Promise<User | null> {
  const response = await fetch(apiPath("auth/me"), {
    method: "GET",
    credentials: "include",
    cache: "no-store",
  });

  if (response.status === 401) {
    return null;
  }

  if (!response.ok) {
    throw new Error("Failed to fetch current User");
  }
  return (await response.json()) as User
}
