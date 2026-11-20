/**
 * Resolves a local `/assets/...` (or `assets/...`) media path against
 * `NEXT_PUBLIC_R2_PUBLIC_URL` when configured, falling back cleanly to local
 * static paths during development or before the R2 public domain is set.
 */
export function resolveMediaUrl(assetPath: string): string {
  if (!assetPath) return assetPath;
  if (/^https?:\/\//i.test(assetPath)) {
    return assetPath;
  }

  const normalized = assetPath.startsWith("/") ? assetPath : `/${assetPath}`;
  const r2Base = process.env.NEXT_PUBLIC_R2_PUBLIC_URL?.trim().replace(/\/+$/, "");

  if (r2Base) {
    return `${r2Base}${normalized}`;
  }

  return normalized;
}
