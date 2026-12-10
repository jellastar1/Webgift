"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Check,
  Copy,
  ExternalLink,
  Heart,
  ImagePlus,
  Monitor,
  Music,
  QrCode,
  Smartphone,
  Sparkles,
  Trash2,
  Wand2,
  X,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { GiftExperience } from "@/components/GiftExperience";
import { HeartQRCode } from "@/components/HeartQRCode";
import { TEMPLATES } from "@/lib/templates";
import {
  buildShareUrl,
  generateGiftId,
  getGiftById,
  saveGift,
} from "@/lib/storage";
import { useHydrated } from "@/lib/useHydrated";
import { CustomGift, GiftEffect, MusicTrack, ThemeStyle } from "@/lib/types";

const EFFECT_OPTIONS: { id: GiftEffect; label: string; emoji: string }[] = [
  { id: "hearts", label: "Tim bay", emoji: "💖" },
  { id: "snow", label: "Tuyết rơi", emoji: "❄️" },
  { id: "petals", label: "Cánh hoa", emoji: "🌸" },
  { id: "sparkles", label: "Lấp lánh", emoji: "✨" },
];

const MUSIC_OPTIONS: { id: MusicTrack; label: string }[] = [
  { id: "romantic-piano", label: "Piano lãng mạn" },
  { id: "music-box", label: "Hộp nhạc ngọt ngào" },
  { id: "christmas-bell", label: "Chuông Giáng sinh" },
  { id: "gentle-lullaby", label: "Giai điệu dịu êm" },
  { id: "none", label: "Không phát nhạc" },
];

const THEME_OPTIONS: { id: ThemeStyle; label: string }[] = [
  { id: "envelope-blush", label: "Thư tình hồng phấn" },
  { id: "envelope-velvet", label: "Thư nhung tím dịu" },
  { id: "christmas-night", label: "Đêm Giáng sinh đỏ" },
  { id: "heart-orbit-3d", label: "Trái tim 3D vũ trụ" },
  { id: "birthday-sparkle", label: "Sinh nhật rực rỡ" },
  { id: "tet-blossom", label: "Tết sắc đỏ mai đào" },
];

function compressImageFile(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const maxDim = 480;
        let { width, height } = img;
        if (width > maxDim || height > maxDim) {
          if (width > height) {
            height = Math.round((height * maxDim) / width);
            width = maxDim;
          } else {
            width = Math.round((width * maxDim) / height);
            height = maxDim;
          }
        }
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          reject(new Error("Canvas unavailable"));
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL("image/jpeg", 0.72));
      };
      img.onerror = reject;
      img.src = String(reader.result);
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

export function CreateGiftClient({
  templateId,
  editGiftId,
}: {
  templateId: string;
  editGiftId?: string;
}) {
  const hydrated = useHydrated();
  if (!hydrated) {
    return (
      <div className="min-h-screen flex flex-col bg-[#fff9fb]">
        <Navbar />
        <div className="flex flex-1 items-center justify-center text-sm font-medium text-[#ff2e79]">
          Đang tải trình thiết kế...
        </div>
      </div>
    );
  }
  return <CreateGiftStudio templateId={templateId} editGiftId={editGiftId} />;
}

function CreateGiftStudio({
  templateId,
  editGiftId,
}: {
  templateId: string;
  editGiftId?: string;
}) {
  const template = useMemo(
    () => TEMPLATES.find((t) => t.id === templateId) || TEMPLATES[0],
    [templateId]
  );

  const initialGift = useMemo(
    () => (editGiftId ? getGiftById(editGiftId) : null),
    [editGiftId]
  );

  const [giftId] = useState<string>(() => initialGift?.id || generateGiftId());
  const [themeStyle, setThemeStyle] = useState<ThemeStyle>(
    initialGift?.themeStyle || template.themeStyle
  );
  const [headline, setHeadline] = useState(
    initialGift?.headline || template.defaultHeadline
  );
  const [recipientName, setRecipientName] = useState(
    initialGift?.recipientName || template.defaultRecipient
  );
  const [senderName, setSenderName] = useState(
    initialGift?.senderName || template.defaultSender
  );
  const [message, setMessage] = useState(
    initialGift?.message || template.defaultMessage
  );
  const [effect, setEffect] = useState<GiftEffect>(
    initialGift?.effect || template.defaultEffect
  );
  const [music, setMusic] = useState<MusicTrack>(
    initialGift?.music || template.defaultMusic
  );
  const [customAudioUrl, setCustomAudioUrl] = useState(
    initialGift?.customAudioUrl || ""
  );
  const [photos, setPhotos] = useState<string[]>(initialGift?.photos || []);
  const [photoUrlInput, setPhotoUrlInput] = useState("");
  const [previewMode, setPreviewMode] = useState<"desktop" | "mobile">("desktop");

  // Result modal
  const [shareUrl, setShareUrl] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const currentGift: CustomGift = useMemo(
    () => ({
      id: giftId,
      templateId: template.id,
      themeStyle,
      headline: headline.trim() || template.defaultHeadline,
      recipientName: recipientName.trim() || "Người thương",
      senderName: senderName.trim() || "Từ trái tim",
      message: message.trim() || template.defaultMessage,
      photos,
      effect,
      music,
      customAudioUrl: customAudioUrl.trim() || undefined,
      accentColor: template.accentColor,
      createdAt: new Date().toISOString(),
    }),
    [
      giftId,
      template,
      themeStyle,
      headline,
      recipientName,
      senderName,
      message,
      photos,
      effect,
      music,
      customAudioUrl,
    ]
  );

  const handleUploadPhotos = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []).slice(0, 6 - photos.length);
    for (const file of files) {
      try {
        const dataUrl = await compressImageFile(file);
        setPhotos((prev) => [...prev, dataUrl].slice(0, 6));
      } catch {
        // Ignore broken image
      }
    }
    e.target.value = "";
  };

  const handleAddPhotoUrl = () => {
    const trimmed = photoUrlInput.trim();
    if (!trimmed) return;
    setPhotos((prev) => [...prev, trimmed].slice(0, 6));
    setPhotoUrlInput("");
  };

  const handleCreateGift = (e: React.FormEvent) => {
    e.preventDefault();
    saveGift(currentGift);
    const url = buildShareUrl(currentGift);
    setShareUrl(url);
  };

  const handleCopyLink = async () => {
    if (!shareUrl) return;
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback ignored
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#fff9fb]">
      <Navbar />

      <div className="mx-auto w-full max-w-7xl flex-1 px-4 sm:px-6 py-6">
        {/* Top Breadcrumb */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Link
              href="/#san-pham"
              className="inline-flex items-center gap-1.5 rounded-full border border-pink-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-zinc-700 hover:border-[#ff2e79] hover:text-[#ff2e79] transition"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Chọn mẫu khác</span>
            </Link>
            <div>
              <h1 className="text-lg sm:text-xl font-extrabold text-zinc-900">
                Thiết kế: <span className="text-[#ff2e79]">{template.title}</span>
              </h1>
              <p className="text-xs text-zinc-500">
                Chỉnh sửa nội dung bên trái — xem trực tiếp món quà bên phải
              </p>
            </div>
          </div>

          <Link
            href={`/gift/${currentGift.id}`}
            onClick={() => saveGift(currentGift)}
            className="inline-flex items-center gap-1.5 rounded-full border border-pink-200 bg-white px-4 py-2 text-xs font-semibold text-zinc-700 hover:border-[#ff2e79] hover:text-[#ff2e79] transition"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            <span>Mở toàn màn hình</span>
          </Link>
        </div>

        {/* Studio Split Layout */}
        <div className="grid grid-cols-1 gap-7 lg:grid-cols-12 items-start">
          {/* LEFT: Form Editor */}
          <form
            onSubmit={handleCreateGift}
            className="lg:col-span-5 space-y-5 rounded-3xl border border-pink-100 bg-white p-5 sm:p-6 shadow-sm"
          >
            {/* Theme Picker */}
            <div>
              <label className="mb-1.5 block text-xs font-bold text-zinc-700">
                Phong cách giao diện
              </label>
              <select
                value={themeStyle}
                onChange={(e) => setThemeStyle(e.target.value as ThemeStyle)}
                className="w-full rounded-xl border border-pink-200 bg-pink-50/40 px-3.5 py-2.5 text-sm font-medium text-zinc-800 outline-none focus:border-[#ff2e79]"
              >
                {THEME_OPTIONS.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Headline */}
            <div>
              <label className="mb-1.5 block text-xs font-bold text-zinc-700">
                Tiêu đề món quà
              </label>
              <input
                type="text"
                value={headline}
                onChange={(e) => setHeadline(e.target.value)}
                placeholder="VD: Gửi người thương của anh ♥"
                className="w-full rounded-xl border border-pink-200 px-3.5 py-2.5 text-sm outline-none focus:border-[#ff2e79] focus:ring-2 focus:ring-pink-100"
              />
            </div>

            {/* Recipient & Sender */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="mb-1.5 block text-xs font-bold text-zinc-700">
                  Tên người nhận
                </label>
                <input
                  type="text"
                  value={recipientName}
                  onChange={(e) => setRecipientName(e.target.value)}
                  placeholder="Em yêu"
                  className="w-full rounded-xl border border-pink-200 px-3.5 py-2.5 text-sm outline-none focus:border-[#ff2e79]"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-bold text-zinc-700">
                  Tên người gửi
                </label>
                <input
                  type="text"
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  placeholder="Anh"
                  className="w-full rounded-xl border border-pink-200 px-3.5 py-2.5 text-sm outline-none focus:border-[#ff2e79]"
                />
              </div>
            </div>

            {/* Message + suggestions */}
            <div>
              <div className="mb-1.5 flex items-center justify-between">
                <label className="text-xs font-bold text-zinc-700">
                  Nội dung lá thư / lời chúc
                </label>
                {template.messageSuggestions.length > 0 && (
                  <button
                    type="button"
                    onClick={() => {
                      const next =
                        template.messageSuggestions[
                          Math.floor(
                            Math.random() * template.messageSuggestions.length
                          )
                        ];
                      setMessage(next);
                    }}
                    className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#ff2e79] hover:underline cursor-pointer"
                  >
                    <Wand2 className="h-3 w-3" />
                    <span>Gợi ý lời chúc</span>
                  </button>
                )}
              </div>
              <textarea
                rows={5}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Viết những điều từ trái tim..."
                className="w-full rounded-xl border border-pink-200 p-3.5 text-sm leading-relaxed outline-none focus:border-[#ff2e79] focus:ring-2 focus:ring-pink-100"
              />
            </div>

            {/* Effect selector */}
            <div>
              <label className="mb-2 flex items-center gap-1.5 text-xs font-bold text-zinc-700">
                <Sparkles className="h-3.5 w-3.5 text-[#ff2e79]" />
                <span>Hiệu ứng không gian</span>
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {EFFECT_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setEffect(opt.id)}
                    className={`rounded-xl border px-2.5 py-2 text-xs font-semibold transition cursor-pointer ${
                      effect === opt.id
                        ? "border-[#ff2e79] bg-pink-50 text-[#ff2e79]"
                        : "border-pink-100 bg-white text-zinc-600 hover:border-pink-300"
                    }`}
                  >
                    <span className="mr-1">{opt.emoji}</span>
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Music selector */}
            <div className="space-y-2.5">
              <label className="flex items-center gap-1.5 text-xs font-bold text-zinc-700">
                <Music className="h-3.5 w-3.5 text-[#ff2e79]" />
                <span>Nhạc nền tích hợp</span>
              </label>
              <select
                value={music}
                onChange={(e) => setMusic(e.target.value as MusicTrack)}
                className="w-full rounded-xl border border-pink-200 bg-white px-3.5 py-2.5 text-sm text-zinc-800 outline-none focus:border-[#ff2e79]"
              >
                {MUSIC_OPTIONS.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.label}
                  </option>
                ))}
              </select>
              <input
                type="url"
                value={customAudioUrl}
                onChange={(e) => setCustomAudioUrl(e.target.value)}
                placeholder="Hoặc dán link MP3 tùy chọn (không bắt buộc)"
                className="w-full rounded-xl border border-pink-100 bg-pink-50/30 px-3.5 py-2 text-xs outline-none focus:border-[#ff2e79]"
              />
            </div>

            {/* Photo Uploader */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <label className="flex items-center gap-1.5 text-xs font-bold text-zinc-700">
                  <ImagePlus className="h-3.5 w-3.5 text-[#ff2e79]" />
                  <span>Ảnh kỷ niệm ({photos.length}/6)</span>
                </label>
                <label className="cursor-pointer rounded-full bg-pink-50 px-3 py-1 text-[11px] font-semibold text-[#ff2e79] hover:bg-pink-100 transition">
                  + Tải ảnh lên
                  <input
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={handleUploadPhotos}
                    className="hidden"
                  />
                </label>
              </div>

              <div className="flex gap-2">
                <input
                  type="url"
                  value={photoUrlInput}
                  onChange={(e) => setPhotoUrlInput(e.target.value)}
                  placeholder="Hoặc dán link ảnh (https://...)"
                  className="flex-1 rounded-xl border border-pink-100 px-3 py-2 text-xs outline-none focus:border-[#ff2e79]"
                />
                <button
                  type="button"
                  onClick={handleAddPhotoUrl}
                  className="rounded-xl border border-pink-200 px-3 py-2 text-xs font-semibold text-[#ff2e79] hover:bg-pink-50 cursor-pointer"
                >
                  Thêm
                </button>
              </div>

              {photos.length > 0 && (
                <div className="grid grid-cols-3 gap-2 pt-1">
                  {photos.map((src, idx) => (
                    <div
                      key={idx}
                      className="group relative h-16 overflow-hidden rounded-xl border border-pink-100"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={src}
                        alt={`Ảnh ${idx + 1}`}
                        className="h-full w-full object-cover"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setPhotos((prev) => prev.filter((_, i) => i !== idx))
                        }
                        className="absolute right-1 top-1 rounded-full bg-black/60 p-1 text-white opacity-0 group-hover:opacity-100 transition cursor-pointer"
                        aria-label="Xóa ảnh"
                      >
                        <Trash2 className="h-3 w-3" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#ff2e79] py-3.5 text-sm font-bold text-white shadow-lg shadow-pink-300/60 hover:bg-[#e11d64] transition cursor-pointer"
            >
              <QrCode className="h-4 w-4" />
              <span>Hoàn tất & Tạo link QR</span>
            </button>
          </form>

          {/* RIGHT: Live Preview */}
          <div className="lg:col-span-7 space-y-3 lg:sticky lg:top-20">
            <div className="flex items-center justify-between rounded-2xl border border-pink-100 bg-white px-4 py-2.5">
              <div className="flex items-center gap-2 text-xs font-semibold text-zinc-600">
                <Heart className="h-4 w-4 fill-[#ff2e79] text-[#ff2e79]" />
                <span>Xem trước trực tiếp</span>
              </div>
              <div className="flex items-center gap-1 rounded-full bg-pink-50 p-1">
                <button
                  type="button"
                  onClick={() => setPreviewMode("desktop")}
                  className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-[11px] font-semibold transition cursor-pointer ${
                    previewMode === "desktop"
                      ? "bg-white text-[#ff2e79] shadow-2xs"
                      : "text-zinc-500"
                  }`}
                >
                  <Monitor className="h-3.5 w-3.5" />
                  <span>Desktop</span>
                </button>
                <button
                  type="button"
                  onClick={() => setPreviewMode("mobile")}
                  className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-[11px] font-semibold transition cursor-pointer ${
                    previewMode === "mobile"
                      ? "bg-white text-[#ff2e79] shadow-2xs"
                      : "text-zinc-500"
                  }`}
                >
                  <Smartphone className="h-3.5 w-3.5" />
                  <span>Điện thoại</span>
                </button>
              </div>
            </div>

            <div className="flex justify-center">
              <div
                className={`transition-all duration-300 ${
                  previewMode === "mobile"
                    ? "w-full max-w-[390px] rounded-[36px] border-8 border-zinc-900 shadow-2xl overflow-hidden"
                    : "w-full rounded-3xl border border-pink-100 shadow-xl overflow-hidden"
                }`}
              >
                <GiftExperience gift={currentGift} compact />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Share & Heart QR Modal */}
      {shareUrl && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4">
          <div className="relative w-full max-w-md rounded-3xl border border-pink-100 bg-white p-6 sm:p-7 shadow-2xl">
            <button
              type="button"
              onClick={() => setShareUrl(null)}
              className="absolute right-4 top-4 rounded-full p-2 text-zinc-400 hover:bg-pink-50 hover:text-[#ff2e79] cursor-pointer"
              aria-label="Đóng"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="text-center">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-pink-50 px-3 py-1 text-xs font-bold text-[#ff2e79]">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Món quà đã sẵn sàng!</span>
              </span>
              <h3 className="mt-2.5 text-xl font-extrabold text-zinc-900">
                Chia sẻ đến {currentGift.recipientName}
              </h3>
              <p className="mt-1 text-xs text-zinc-500">
                Gửi đường link bên dưới hoặc tải mã QR hình trái tim để người thương quét mở quà.
              </p>
            </div>

            <div className="mt-4">
              <HeartQRCode value={shareUrl} title={currentGift.headline} />
            </div>

            <div className="mt-5 flex items-center gap-2 rounded-2xl border border-pink-100 bg-pink-50/50 p-2">
              <input
                type="text"
                readOnly
                value={shareUrl}
                className="flex-1 bg-transparent px-2 text-xs text-zinc-600 outline-none truncate"
              />
              <button
                type="button"
                onClick={handleCopyLink}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-[#ff2e79] px-3.5 py-2 text-xs font-bold text-white hover:bg-[#e11d64] transition cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5" />
                    <span>Đã chép</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Sao chép</span>
                  </>
                )}
              </button>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-2.5">
              <Link
                href={`/gift/${currentGift.id}`}
                className="inline-flex items-center justify-center gap-1.5 rounded-full border border-pink-200 bg-white py-2.5 text-xs font-bold text-zinc-700 hover:border-[#ff2e79] hover:text-[#ff2e79] transition"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                <span>Mở trang quà tặng</span>
              </Link>
              <Link
                href="/manage"
                className="inline-flex items-center justify-center gap-1.5 rounded-full bg-zinc-900 py-2.5 text-xs font-bold text-white hover:bg-zinc-800 transition"
              >
                <span>Trang quản lý</span>
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
