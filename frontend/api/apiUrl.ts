// Browser requests stay on the frontend origin. Next.js/Vercel proxies /api
// to the backend, keeping credentialed auth requests same-origin.
export const API_URL = "";

export function apiPath(path: string): string {
  return `${API_URL}/api/${path.replace(/^\/+/, "")}`;
}
