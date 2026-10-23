import type { Comic } from "@/types/comic";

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
}

export default async function getComics(
  options: GetComicsOptions = {},
): Promise<Comic[]> {
  const { sort = "latest", genre, limit = 20 } = options;
  const baseUrl = getBaseUrl();

  const params = new URLSearchParams();

  if (sort) params.set("sort", sort);
  if (limit) params.set("limit", limit.toString());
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
  return response.json();
}
