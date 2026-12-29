import type { NextConfig } from "next";

// Two ways to publish from the same code:
//   npm run build         full site with working form endpoints (Vercel, or any Node host)
//   npm run build:static  static files only (GitHub Pages); forms need NEXT_PUBLIC_API_BASE_URL
const isStatic = process.env.STATIC_EXPORT === "true";
const basePath = process.env.BASE_PATH ?? "";

const config: NextConfig = {
  basePath,
  poweredByHeader: false,
  images: { unoptimized: true },
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
    NEXT_PUBLIC_STATIC_EXPORT: isStatic ? "true" : "",
  },
  // Files ending in .server.ts are API routes. A static export cannot contain them.
  pageExtensions: isStatic ? ["tsx", "ts"] : ["server.ts", "tsx", "ts"],
  ...(isStatic
    ? { output: "export" as const, trailingSlash: true }
    : {
        async headers() {
          return [
            {
              source: "/:path*",
              headers: [
                { key: "X-Content-Type-Options", value: "nosniff" },
                { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
                { key: "X-Frame-Options", value: "SAMEORIGIN" },
              ],
            },
          ];
        },
      }),
};

export default config;
