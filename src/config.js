export const CONFIG = {
  brand: "Stayflow",
  siteUrl: "https://stayflow.de5.net",
  email: "stayflowtech@gmail.com",
  appUrl: "/login",
  // The site is served from the same domain as the app. Set VITE_API_URL only for local work.
  apiUrl: (import.meta.env.VITE_API_URL || "/api/v1").replace(/\/$/, ""),
};
