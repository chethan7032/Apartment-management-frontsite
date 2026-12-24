export const CONFIG = {
  brand: "Stayflow",
  email: "stayflowtech@gmail.com",
  appUrl: "https://stayflow.de5.net/login",
  // Plans and prices come from the super admin portal through this API.
  apiUrl: (import.meta.env.VITE_API_URL || "https://stayflow.de5.net/api/v1").replace(/\/$/, ""),
};
