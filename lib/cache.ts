// Shared cache configuration for public (read-only) data.
// Public pages are cached briefly so navigation stays fast; every admin
// mutation calls revalidatePublic(), which invalidates this tag immediately.
export const PUBLIC_DATA_TAG = "public-data";
export const PUBLIC_DATA_TTL = 300;