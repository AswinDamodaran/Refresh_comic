import type { Comic } from "@/types/comic";
import { backendUrl } from "./backendUrl";

export default async function getPopularComics(
  limit = 20
): Promise<Comic[]> {
  const safeLimit = Number.isFinite(limit) ? Math.min(100, Math.max(1, Math.floor(limit))) : 20;
  const baseUrl = backendUrl;

  const params = new URLSearchParams({
    sort: "popular",
    limit: String(safeLimit),
  });

  const response = await fetch(
    `${baseUrl}/api/comics?${params.toString()}`,
    {
      cache: "no-store",
    }
  );

  if (!response.ok) {
    throw new Error(
      `Failed to fetch popular comics: ${response.status} ${response.statusText}`
    );
  }

  const result: unknown = await response.json();
  if (Array.isArray(result)) return result as Comic[];
  if (
    typeof result === "object" && result !== null &&
    "items" in result && Array.isArray(result.items)
  ) {
    return result.items as Comic[];
  }
  throw new Error("The comics API returned an unsupported response format.");
}
