import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV !== "production";

function resolveBasePath(): string {
  const fromEnv = process.env.PAGES_BASE_PATH ?? process.env.NEXT_PUBLIC_BASE_PATH;
  if (typeof fromEnv === "string") return fromEnv.replace(/\/$/, "");

  if (process.env.GITHUB_ACTIONS === "true") {
    const repo = process.env.GITHUB_REPOSITORY?.split("/")[1] ?? "";
    if (repo && !repo.toLowerCase().endsWith(".github.io")) return `/${repo}`;
  }

  return "";
}

const basePath = resolveBasePath();

const nextConfig: NextConfig = {
  experimental: {
    globalNotFound: true,
  },
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
    NEXT_PUBLIC_TRAILING_SLASH: isDev ? "" : "1",
  },
  ...(isDev
    ? {
        async redirects() {
          return [
            {
              source: "/",
              has: [{ type: "cookie", key: "NEXT_LOCALE", value: "en" }],
              destination: "/en",
              permanent: false,
            },
            {
              source: "/",
              destination: "/fa",
              permanent: false,
            },
          ];
        },
        async headers() {
          return [
            {
              source: "/:path*",
              headers: [
                { key: "X-Content-Type-Options", value: "nosniff" },
                { key: "X-Frame-Options", value: "DENY" },
                { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
                { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
              ],
            },
          ];
        },
      }
    : {
        output: "export" as const,
        trailingSlash: true,
        images: { unoptimized: true },
        ...(basePath ? { basePath } : {}),
      }),
};

export default nextConfig;
