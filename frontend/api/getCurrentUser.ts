import { User } from "@/types/auth";
import { apiPath } from "./apiUrl";

export default async function getCurrentUser(): Promise<User | null> {
  try {
    const response = await fetch(apiPath("auth/me"), {
      method: "GET",
      credentials: "include",
      cache: "no-store",
    });
    if (!response.ok) {
      return null;
    }
    return await response.json();
  } catch (error) {
    console.error("failed to fetch user session", error);
    return null;
  }
}
