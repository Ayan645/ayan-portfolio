const DEFAULT_SITE_URL = "https://ayan-sheikh.vercel.app";

export function getSiteUrl(rawUrl = process.env.NEXT_PUBLIC_SITE_URL): string {
  const candidate = rawUrl?.trim();
  if (!candidate) {
    return DEFAULT_SITE_URL;
  }

  try {
    const parsed = new URL(candidate);
    if (parsed.protocol === "https:" || parsed.protocol === "http:") {
      return parsed.origin;
    }
  } catch {
    // Fall back when env variable is malformed.
  }

  return DEFAULT_SITE_URL;
}
