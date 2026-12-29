import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // Крок 4. Дозвольте завантажувати фото з cdn.dummyjson.com
};

export default nextConfig;
