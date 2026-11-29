import type { ComicPage } from "@/types/comic";

function getBaseUrl(): string {
  const url = process.env.BASE_URL || process.env.NEXT_PUBLIC_API_URL || (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "") || (process.env.NODE_ENV === "development" ? "http://localhost:8000" : "");

  if (!url) {
    throw new Error("Backend URL is not defined");
  }

  return url.replace(/\/+$/, "");
}

export interface GetComicsOptions {
  sort?: "latest" | "popular";
  genre?: string;
  search?: string;
  limit?: number;
  page?: number;
}

export default async function getComics(
  options: GetComicsOptions = {},
): Promise<ComicPage> {
  const { sort = "latest", genre, search, limit = 20, page = 1 } = options;
  const safeLimit = Number.isFinite(limit) ? Math.min(100, Math.max(1, Math.floor(limit))) : 20;
  const safePage = Number.isFinite(page) ? Math.max(1, Math.floor(page)) : 1;
  const baseUrl = getBaseUrl();

  const params = new URLSearchParams();

  if (sort) params.set("sort", sort);
  params.set("limit", safeLimit.toString());
  params.set("page", safePage.toString());
  if (genre?.trim()) params.set("genre", genre.trim());
  if (search?.trim()) params.set("search", search.trim());

  const endpoint = `${baseUrl}/api/comics?${params.toString()}`;

  const response = await fetch(endpoint, {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(
      `Failed to fetch comics: ${response.status} ${response.statusText}`,
    );
  }
  const data: unknown = await response.json();

  // Accept the earlier array response while a backend instance is being restarted.
  if (Array.isArray(data)) {
    const items = data as ComicPage["items"];
    return {
      items,
      // A full legacy page suggests another page may exist; the updated API
      // returns the exact total and takes this branch out of normal use.
      total: (safePage - 1) * safeLimit + items.length + (items.length === safeLimit ? 1 : 0),
      page: safePage,
      limit: safeLimit,
    };
  }

  if (
    typeof data === "object" && data !== null &&
    "items" in data && Array.isArray(data.items) &&
    "total" in data && typeof data.total === "number"
  ) {
    return data as ComicPage;
  }

  throw new Error("The comics API returned an unsupported response format.");
}
