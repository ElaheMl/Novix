// Contact details are placeholders until NOVIX supplies the real ones (Phase 2 asset list A7, A8).
function resolveSiteUrl(): string {
  const fromEnv = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "");
  if (fromEnv) return fromEnv;

  if (process.env.GITHUB_ACTIONS === "true") {
    const owner = (process.env.GITHUB_REPOSITORY_OWNER ?? "").toLowerCase();
    const base = (process.env.NEXT_PUBLIC_BASE_PATH ?? process.env.PAGES_BASE_PATH ?? "").replace(/\/$/, "");
    if (owner) return `https://${owner}.github.io${base}`;
  }

  return "http://localhost:3000";
}

export const site = {
  url: resolveSiteUrl(),
  email: "hello@novix.studio",
  phone: "+98 21 0000 0000",
  whatsapp: "https://wa.me/989000000000",
  telegram: "https://t.me/novix_studio",
  socials: [] as { label: string; href: string }[],
};
