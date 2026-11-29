const backendBase = (
  process.env.BASE_URL ||
  process.env.NEXT_PUBLIC_API_URL ||
  (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : '') ||
  (process.env.NODE_ENV === 'development' ? 'http://localhost:8000' : '')
).replace(/\/+$/, '');

export async function fetchBackend<T>(path: string): Promise<T> {
  if (!backendBase) throw new Error('Set BASE_URL to the backend URL for server rendered pages.');
  const response = await fetch(`${backendBase}/api/${path.replace(/^\/+/, '')}`, { cache: 'no-store' });
  if (!response.ok) throw new Error(`Backend request failed (${response.status}).`);
  return response.json() as Promise<T>;
}
