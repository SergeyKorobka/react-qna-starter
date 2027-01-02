import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // Показує в терміналі кожен запит застосунку до бекенда.
  logging: { fetches: { fullUrl: true } },
  images: {
    // Крок 3. Дозвольте фото з бекенда: remotePatterns
    // Потрібно, лише поки бекенд працює на вашому компʼютері.
    dangerouslyAllowLocalIP: process.env.API_URL?.includes("localhost"),
  },
};

export default nextConfig;
