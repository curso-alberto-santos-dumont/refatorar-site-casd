import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // O site antigo (WordPress) serve todas as rotas com barra final.
  trailingSlash: true,
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
