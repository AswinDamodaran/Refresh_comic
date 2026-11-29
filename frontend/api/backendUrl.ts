const configuredBackendUrl =
  process.env.BASE_URL ||
  process.env.NEXT_PUBLIC_API_URL ||
  (process.env.NODE_ENV === "development" ? "http://localhost:8000" : "https://refresh-comic-1.onrender.com");

export const backendUrl = configuredBackendUrl.replace(/\/+$/, "");
