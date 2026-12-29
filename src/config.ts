// Toggle to "https://outstandingdesignart.com/wp-content" to load live WordPress uploads, or keep "" for local /public/uploads & bundled assets.
export const IMAGE_BASE_URL = "";

export const BRAND = {
  enName: "Outstanding Design Art",
  arName: "فن التصميم المتميّز",
  enShort: "ODA",
  phoneDisplay: "+968 7922 2470",
  phoneRaw: "96879222470",
  whatsappBase: "https://wa.me/96879222470",
  email: "Hogrid365@gmail.com",
  instagramHandle: "@Artdesigner_Oman",
  instagramUrl: "https://www.instagram.com/Artdesigner_Oman/",
  established: 2017,
} as const;

export function resolveImageUrl(path: string): string {
  if (!path) return "";
  if (
    path.startsWith("http://") ||
    path.startsWith("https://") ||
    path.startsWith("data:") ||
    path.startsWith("/src/assets/") ||
    path.startsWith("/assets/")
  ) {
    return path;
  }
  return `${IMAGE_BASE_URL}${path.startsWith("/") ? "" : "/"}${path}`;
}

export function buildWhatsAppUrl(message: string): string {
  return `${BRAND.whatsappBase}?text=${encodeURIComponent(message)}`;
}
