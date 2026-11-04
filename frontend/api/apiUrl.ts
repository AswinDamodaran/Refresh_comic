/**
 * Use the local API during development. In production, keep requests on the
 * frontend origin so the Vercel /api rewrite can route them to the backend.
 */
const configuredUrl = process.env.NEXT_PUBLIC_API_URL?.trim();
const pointsToLocalhost = /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?(?:\/|$)/i.test(
  configuredUrl || "",
);
const usableConfiguredUrl =
  process.env.NODE_ENV === "production" && pointsToLocalhost
    ? ""
    : configuredUrl;

export const API_URL = (
  usableConfiguredUrl ||
  (process.env.NODE_ENV === "development" ? "http://localhost:8000" : "")
).replace(/\/+$/, "");

export function apiPath(path: string): string {
  return `${API_URL}/api/${path.replace(/^\/+/, "")}`;
}
