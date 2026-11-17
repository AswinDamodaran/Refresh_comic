import type { ComicPage } from "@/types/comic";

function getBaseUrl(): string {
  const url = process.env.BASE_URL;

  if (!url) {
    throw new Error("Backend URL is not defined");
  }

  return url.replace(/\/+$/, "");
}

export interface GetComicsOptions {
  sort?: "latest" | "popular";
  genre?: string;
  limit?: number;
  page?: number;
}

export default async function getComics(
  options: GetComicsOptions = {},
): Promise<ComicPage> {
  const { sort = "latest", genre, limit = 20, page = 1 } = options;
  const baseUrl = getBaseUrl();

  const params = new URLSearchParams();

  if (sort) params.set("sort", sort);
  if (limit) params.set("limit", limit.toString());
  params.set("page", Math.max(1, page).toString());
  if (genre) params.set("genre", genre);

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
      total: (page - 1) * limit + items.length + (items.length === limit ? 1 : 0),
      page,
      limit,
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
