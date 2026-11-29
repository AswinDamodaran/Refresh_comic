import { backendUrl } from "./backendUrl";

export async function fetchBackend<T>(path: string): Promise<T> {
  const response = await fetch(`${backendUrl}/api/${path.replace(/^\/+/, "")}`, {
    cache: "no-store",
  });
  if (!response.ok) throw new Error(`Backend request failed (${response.status}).`);
  return response.json() as Promise<T>;
}
