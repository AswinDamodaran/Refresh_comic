import { User } from "@/types/auth";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export async function getCurrentUser(): Promise<User | null> {
  if (!API_URL) {
    throw new Error("base url is not configured");
  }
  const response = await fetch(`${API_URL}api/auth/me`, {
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
