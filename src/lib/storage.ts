import { CustomGift, MockUser, ReviewItem } from "./types";
import { INITIAL_REVIEWS, TEMPLATES } from "./templates";

const GIFTS_KEY = "lovegift_items_v1";
const REVIEWS_KEY = "lovegift_reviews_v1";
const USER_KEY = "lovegift_user_v1";

export function generateGiftId(): string {
  const chars = "abcdefghijkmnpqrstuvwxyz23456789";
  let code = "";
  for (let i = 0; i < 7; i++) {
    code += chars[Math.floor(Math.random() * chars.length)];
  }
  return `lg-${code}`;
}

export function loadSavedGifts(): CustomGift[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(GIFTS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveGift(gift: CustomGift): void {
  if (typeof window === "undefined") return;
  const list = loadSavedGifts();
  const idx = list.findIndex((item) => item.id === gift.id);
  if (idx >= 0) {
    list[idx] = gift;
  } else {
    list.unshift(gift);
  }
  window.localStorage.setItem(GIFTS_KEY, JSON.stringify(list));
}

export function deleteGift(id: string): void {
  if (typeof window === "undefined") return;
  const list = loadSavedGifts().filter((item) => item.id !== id);
  window.localStorage.setItem(GIFTS_KEY, JSON.stringify(list));
}

export function getGiftById(id: string): CustomGift | null {
  const saved = loadSavedGifts().find((item) => item.id === id);
  if (saved) return saved;

  // Support demo shortcuts like demo-phong-bi-thu-tinh
  if (id.startsWith("demo-")) {
    const templateId = id.replace("demo-", "");
    const tpl = TEMPLATES.find((t) => t.id === templateId) || TEMPLATES[0];
    return {
      id,
      templateId: tpl.id,
      themeStyle: tpl.themeStyle,
      headline: tpl.defaultHeadline,
      recipientName: tpl.defaultRecipient,
      senderName: tpl.defaultSender,
      message: tpl.defaultMessage,
      photos: [],
      effect: tpl.defaultEffect,
      music: tpl.defaultMusic,
      accentColor: tpl.accentColor,
      createdAt: new Date().toISOString(),
    };
  }
  return null;
}

/**
 * Encodes gift data into URL-safe base64 so shared links work across tabs/devices
 * without requiring a backend database. Falls back gracefully if photos are large.
 */
export function encodeGiftPayload(gift: CustomGift): string {
  try {
    // Strip very large inline base64 images if encoding into URL to keep QR scannable
    const compactPhotos = gift.photos.filter(
      (p) => p.startsWith("http") || p.length < 3500
    );
    const payload: CustomGift = {
      ...gift,
      photos: compactPhotos,
    };
    const json = JSON.stringify(payload);
    const bytes = new TextEncoder().encode(json);
    let binary = "";
    for (let i = 0; i < bytes.length; i++) {
      binary += String.fromCharCode(bytes[i]);
    }
    return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  } catch {
    return "";
  }
}

export function decodeGiftPayload(encoded: string): CustomGift | null {
  try {
    const padded = encoded.replace(/-/g, "+").replace(/_/g, "/");
    const binary = atob(padded);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    const json = new TextDecoder().decode(bytes);
    const parsed = JSON.parse(json) as CustomGift;
    if (!parsed || !parsed.headline || !parsed.message) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function buildShareUrl(gift: CustomGift): string {
  const origin =
    typeof window !== "undefined" ? window.location.origin : "http://localhost:3000";
  const encoded = encodeGiftPayload(gift);
  if (!encoded || encoded.length > 2600) {
    return `${origin}/gift/${gift.id}`;
  }
  return `${origin}/gift/${gift.id}?d=${encoded}`;
}

export function loadReviews(): ReviewItem[] {
  if (typeof window === "undefined") return INITIAL_REVIEWS;
  try {
    const raw = window.localStorage.getItem(REVIEWS_KEY);
    if (!raw) return INITIAL_REVIEWS;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : INITIAL_REVIEWS;
  } catch {
    return INITIAL_REVIEWS;
  }
}

export function saveReview(review: ReviewItem): ReviewItem[] {
  const existing = loadReviews();
  const next = [review, ...existing];
  if (typeof window !== "undefined") {
    window.localStorage.setItem(REVIEWS_KEY, JSON.stringify(next));
  }
  return next;
}

export function loadUser(): MockUser | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(USER_KEY);
    return raw ? (JSON.parse(raw) as MockUser) : null;
  } catch {
    return null;
  }
}

export function saveUser(user: MockUser | null): void {
  if (typeof window === "undefined") return;
  if (!user) {
    window.localStorage.removeItem(USER_KEY);
  } else {
    window.localStorage.setItem(USER_KEY, JSON.stringify(user));
  }
}
