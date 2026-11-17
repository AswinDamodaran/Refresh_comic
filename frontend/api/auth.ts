import { User } from "@/types/auth";
import { apiPath } from "./apiUrl";

export async function getCurrentUser(): Promise<User | null> {
  const response = await fetch(apiPath("auth/session"), {
    method: "GET",
    credentials: "include",
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("Failed to fetch current User");
  }
  return (await response.json()) as User | null;
}
