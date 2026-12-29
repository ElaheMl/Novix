const rawBasePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** GitHub Pages project sites are served from `/<repo>`; empty for local and user sites. */
export const basePath = rawBasePath.replace(/\/$/, "");

export const trailingSlash = process.env.NEXT_PUBLIC_TRAILING_SLASH === "1";

export function withBasePath(path: string): string {
  if (!path.startsWith("/")) return path;
  return `${basePath}${path}`;
}

export function localePath(locale: string): string {
  return withBasePath(`/${locale}${trailingSlash ? "/" : ""}`);
}

export function cookiePath(): string {
  return basePath || "/";
}
