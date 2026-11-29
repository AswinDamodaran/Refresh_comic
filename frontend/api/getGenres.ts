import { backendUrl } from "./backendUrl";

export default async function getGenres(): Promise<string[]> {
  const response = await fetch(`${backendUrl}/api/genres`, { cache: "no-store" });
  if (!response.ok) throw new Error(`Failed to fetch genres (${response.status}).`);
  return response.json() as Promise<string[]>;
}
