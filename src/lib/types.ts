export type Locale = "vi" | "en";

export type CategoryId =
  | "all"
  | "valentine"
  | "birthday"
  | "womens-day"
  | "teachers-day"
  | "festival"
  | "tet"
  | "3d";

export type GiftEffect = "hearts" | "snow" | "petals" | "sparkles";

export type MusicTrack =
  | "romantic-piano"
  | "music-box"
  | "christmas-bell"
  | "gentle-lullaby"
  | "none";

export type ThemeStyle =
  | "envelope-velvet"
  | "envelope-blush"
  | "christmas-night"
  | "heart-orbit-3d"
  | "birthday-sparkle"
  | "tet-blossom";

export interface GiftTemplate {
  id: string;
  title: string;
  titleEn: string;
  description: string;
  descriptionEn: string;
  category: Exclude<CategoryId, "all">;
  priceLabel: string;
  priceLabelEn: string;
  isFree: boolean;
  hasDemoButton?: boolean;
  themeStyle: ThemeStyle;
  accentColor: string;
  envelopeColor: string;
  bgGradient: string;
  defaultHeadline: string;
  defaultRecipient: string;
  defaultSender: string;
  defaultMessage: string;
  defaultEffect: GiftEffect;
  defaultMusic: MusicTrack;
  messageSuggestions: string[];
  badgeText?: string;
}

export interface CustomGift {
  id: string;
  templateId: string;
  themeStyle: ThemeStyle;
  headline: string;
  recipientName: string;
  senderName: string;
  message: string;
  photos: string[];
  effect: GiftEffect;
  music: MusicTrack;
  customAudioUrl?: string;
  accentColor: string;
  createdAt: string;
}

export interface ReviewItem {
  id: string;
  author: string;
  rating: number;
  comment: string;
  createdAt: string;
  badge?: string;
}

export interface MockUser {
  name: string;
  email: string;
}
