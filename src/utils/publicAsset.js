export function publicAsset(path) {
  const base = import.meta.env.BASE_URL || "/";
  const cleanedBase = base.endsWith("/") ? base : `${base}/`;
  const cleanedPath = String(path || "").replace(/^\/+/, "");
  return `${cleanedBase}${cleanedPath}`;
}

