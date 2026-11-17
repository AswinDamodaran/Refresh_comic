import toast from "react-hot-toast";
import { apiPath } from "./apiUrl";

export default async function logoutUser(): Promise<void> {
  const response = await fetch(apiPath("auth/logout"), {
    method: "POST",
    credentials: "include",
  });
  if (!response.ok) {
    throw new Error("Failed to logout");
  }
  toast.success("Logout successful");
}
