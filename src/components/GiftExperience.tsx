"use client";

import React, { useState } from "react";
import { CustomGift } from "@/lib/types";
import { SAMPLE_PHOTO_CARDS } from "@/lib/templates";
import { ParticleCanvas } from "./ParticleCanvas";
import { MusicPlayer } from "./MusicPlayer";
import { Heart, RotateCcw, Sparkles, X } from "lucide-react";

export function GiftExperience({
  gift,
  compact = false,
}: {
  gift: CustomGift;
  compact?: boolean;
}) {
  const [opened, setOpened] = useState(false);
  const [heartCount, setHeartCount] = useState(0);
  const [burstHearts, setBurstHearts] = useState<number[]>([]);
  const [lightboxImg, setLightboxImg] = useState<string | null>(null);

  const isDark = gift.themeStyle === "christmas-night" || gift.themeStyle === "heart-orbit-3d";

  const backdropClass = (() => {
    switch (gift.themeStyle) {
      case "christmas-night":
        return "bg-gradient-to-br from-[#1f0910] via-[#450a18] to-[#17060b] text-white";
      case "heart-orbit-3d":
        return "bg-gradient-to-br from-[#2a0c33] via-[#581c5f] to-[#831843] text-white";
      case "tet-blossom":
        return "bg-gradient-to-br from-[#991b1b] via-[#dc2626] to-[#7f1d1d] text-white";
      case "birthday-sparkle":
        return "bg-gradient-to-br from-[#fffbeb] via-[#fff1f2] to-[#ffe4e6] text-zinc-900";
      case "envelope-velvet":
        return "bg-gradient-to-br from-[#fdf2f8] via-[#fce7f3] to-[#f5d0fe] text-zinc-900";
      default:
        return "bg-gradient-to-br from-[#fff5f8] via-[#ffe4ef] to-[#ffd6e7] text-zinc-900";
    }
  })();

  const envelopeColors = (() => {
    if (gift.themeStyle === "christmas-night" || gift.themeStyle === "tet-blossom") {
      return {
        body: "from-[#b91c1c] to-[#7f1d1d]",
        flap: "from-[#dc2626] to-[#991b1b]",
        border: "border-amber-200/40",
        seal: "bg-amber-300 text-[#7f1d1d]",
      };
    }
    return {
      body: "from-[#ff6b9d] to-[#ff2e79]",
      flap: "from-[#ff85b3] to-[#ff4d8d]",
      border: "border-pink-200",
      seal: "bg-white text-[#ff2e79]",
    };
  })();

  const handleOpen = () => {
    setOpened(true);
    triggerHeartBurst();
    if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent("lovegift:play-music"));
    }
  };

  const triggerHeartBurst = () => {
    const id = Date.now();
    setHeartCount((c) => c + 1);
    setBurstHearts((prev) => [...prev, id]);
    setTimeout(() => {
      setBurstHearts((prev) => prev.filter((item) => item !== id));
    }, 1200);
  };

  const paragraphs = gift.message
    .split(/\n+/)
    .map((p) => p.trim())
    .filter(Boolean);

  return (
    <div
      className={`relative flex w-full flex-col items-center justify-center overflow-hidden ${backdropClass} ${
        compact ? "min-h-[540px] rounded-3xl p-4 sm:p-6" : "min-h-screen px-4 py-12 sm:px-6"
      }`}
    >
      {/* Ambient particles */}
      <ParticleCanvas effect={gift.effect} density={compact ? 22 : 40} />

      {/* Soft ambient glows */}
      <div className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-pink-400/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-rose-400/20 blur-3xl" />

      {/* Top Controls Bar */}
      <div className="relative z-20 mb-6 flex w-full max-w-2xl items-center justify-between gap-3">
        <div
          className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-semibold backdrop-blur-md ${
            isDark
              ? "bg-white/15 text-pink-100 border border-white/20"
              : "bg-white/85 text-[#ff2e79] border border-pink-200 shadow-xs"
          }`}
        >
          <Sparkles className="h-3.5 w-3.5" />
          <span>{gift.headline}</span>
        </div>

        <MusicPlayer
          track={gift.music}
          customAudioUrl={gift.customAudioUrl}
          darkMode={isDark}
        />
      </div>

      {/* Interactive Stage */}
      <div className="relative z-20 flex w-full max-w-2xl flex-col items-center justify-center">
        {/* Optional 3D Heart Orbit header when theme is heart-orbit-3d */}
        {gift.themeStyle === "heart-orbit-3d" && (
          <div className="mb-6 relative flex h-36 w-full items-center justify-center">
            <div className="absolute h-36 w-56 rounded-full border border-pink-300/30 rotate-6" />
            <div className="absolute h-24 w-44 rounded-full border border-pink-200/40 -rotate-6" />
            <div className="relative flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-[#ff75a8] to-[#ff2e79] shadow-[0_0_35px_rgba(255,46,121,0.85)] animate-pulse-heart">
              <Heart className="h-8 w-8 fill-white text-white" />
            </div>
            <div className="absolute left-4 sm:left-12 top-2 rounded-full bg-white/95 px-3 py-1 text-[11px] font-semibold text-[#ff2e79] shadow-md animate-float-slow">
              I love you ♥
            </div>
            <div className="absolute right-4 sm:right-12 bottom-2 rounded-full bg-white/95 px-3 py-1 text-[11px] font-semibold text-[#ff2e79] shadow-md animate-float-reverse">
              Forever ✨
            </div>
          </div>
        )}

        {/* CLOSED ENVELOPE STATE */}
        {!opened ? (
          <div className="flex flex-col items-center text-center">
            <p
              className={`mb-5 text-sm font-medium ${
                isDark ? "text-pink-100/90" : "text-zinc-600"
              }`}
            >
              Bạn có một bức thư đặc biệt gửi đến{" "}
              <strong className={isDark ? "text-white" : "text-[#ff2e79]"}>
                {gift.recipientName || "bạn"}
              </strong>
            </p>

            {/* 3D Interactive Envelope */}
            <button
              type="button"
              onClick={handleOpen}
              className="group relative flex h-56 w-80 sm:h-64 sm:w-96 items-center justify-center rounded-2xl shadow-2xl transition-transform duration-300 hover:-translate-y-1.5 hover:scale-[1.02] cursor-pointer perspective-1200"
              aria-label="Mở phong bì thư"
            >
              {/* Envelope back body */}
              <div
                className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${envelopeColors.body} border ${envelopeColors.border} shadow-xl`}
              />

              {/* Inner letter peeking */}
              <div className="absolute inset-x-4 top-3 h-28 rounded-t-xl bg-[#fffaf5] shadow-inner transition-transform duration-300 group-hover:-translate-y-2 flex items-start justify-center pt-3">
                <p
                  className="text-base font-bold text-[#ff2e79]"
                  style={{ fontFamily: "var(--font-script-vn), cursive" }}
                >
                  {gift.headline}
                </p>
              </div>

              {/* Lower envelope pockets */}
              <div
                className={`absolute inset-0 rounded-2xl bg-gradient-to-t ${envelopeColors.body} opacity-95`}
                style={{
                  clipPath: "polygon(0 38%, 50% 68%, 100% 38%, 100% 100%, 0 100%)",
                }}
              />

              {/* Top triangular flap */}
              <div
                className={`absolute inset-x-0 top-0 h-36 rounded-t-2xl bg-gradient-to-b ${envelopeColors.flap} shadow-md transition-transform duration-300 origin-top group-hover:rotate-x-12`}
                style={{
                  clipPath: "polygon(0 0, 100% 0, 50% 100%)",
                }}
              />

              {/* Wax seal heart */}
              <div
                className={`relative z-20 mt-6 flex h-14 w-14 items-center justify-center rounded-full ${envelopeColors.seal} shadow-lg ring-4 ring-white/40 transition-transform duration-300 group-hover:scale-110`}
              >
                <Heart className="h-6 w-6 fill-current animate-pulse" />
              </div>
            </button>

            <button
              type="button"
              onClick={handleOpen}
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#ff2e79] px-7 py-3 text-sm font-bold text-white shadow-lg shadow-pink-500/30 hover:bg-[#e11d64] transition cursor-pointer"
            >
              <Heart className="h-4 w-4 fill-white" />
              <span>Chạm để mở bức thư</span>
            </button>
          </div>
        ) : (
          /* OPENED LETTER CARD STATE */
          <div className="w-full animate-[fadeIn_0.5s_ease-out]">
            <div className="relative rounded-3xl border border-pink-200/80 bg-[#fffdf9] p-6 sm:p-9 text-zinc-800 shadow-2xl">
              {/* Decorative top ribbon */}
              <div className="mb-5 flex items-center justify-between border-b border-pink-100 pb-4">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-pink-400">
                    Gửi đến
                  </span>
                  <h2
                    className="text-2xl sm:text-3xl font-bold text-[#ff2e79]"
                    style={{ fontFamily: "var(--font-script-vn), cursive" }}
                  >
                    {gift.recipientName || "Người thương"},
                  </h2>
                </div>
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-pink-50 text-[#ff2e79]">
                  <Heart className="h-5 w-5 fill-current" />
                </div>
              </div>

              {/* Letter body */}
              <div className="space-y-4 text-sm sm:text-base leading-relaxed text-zinc-700">
                {paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>

              {/* Photo Gallery / Polaroid Memories */}
              <div className="mt-7">
                {gift.photos.length > 0 ? (
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {gift.photos.map((src, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setLightboxImg(src)}
                        className={`group overflow-hidden rounded-xl border border-pink-100 bg-white p-1.5 shadow-md transition hover:scale-[1.03] cursor-pointer ${
                          idx % 2 === 0 ? "-rotate-1" : "rotate-1"
                        }`}
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={src}
                          alt={`Kỷ niệm ${idx + 1}`}
                          className="h-28 sm:h-32 w-full rounded-lg object-cover"
                        />
                      </button>
                    ))}
                  </div>
                ) : (
                  <div className="grid grid-cols-3 gap-2.5 pt-1">
                    {SAMPLE_PHOTO_CARDS.map((card, idx) => (
                      <div
                        key={idx}
                        className={`rounded-xl border border-pink-100 bg-white p-1.5 shadow-sm ${
                          idx === 0 ? "-rotate-2" : idx === 2 ? "rotate-2" : ""
                        }`}
                      >
                        <div
                          className="flex h-20 sm:h-24 w-full items-center justify-center rounded-lg text-white"
                          style={{ background: card.gradient }}
                        >
                          <Heart className="h-6 w-6 fill-white/80 text-white" />
                        </div>
                        <p className="mt-1.5 truncate text-center text-[10px] font-semibold text-zinc-500">
                          {card.title}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Signature & Actions */}
              <div className="mt-7 flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-t border-pink-100 pt-5">
                <div>
                  <p className="text-xs text-zinc-400">Thương gửi từ</p>
                  <p
                    className="text-2xl font-bold text-zinc-900"
                    style={{ fontFamily: "var(--font-script-vn), cursive" }}
                  >
                    {gift.senderName || "Người bí mật"} ♥
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <div className="relative">
                    <button
                      type="button"
                      onClick={triggerHeartBurst}
                      className="inline-flex items-center gap-1.5 rounded-full bg-pink-50 border border-pink-200 px-4 py-2 text-xs font-bold text-[#ff2e79] hover:bg-[#ff2e79] hover:text-white transition cursor-pointer"
                    >
                      <Heart className="h-3.5 w-3.5 fill-current" />
                      <span>Thả tim {heartCount > 0 ? `(${heartCount})` : ""}</span>
                    </button>

                    {burstHearts.map((id) => (
                      <span
                        key={id}
                        className="pointer-events-none absolute -top-6 left-1/2 -translate-x-1/2 text-lg text-[#ff2e79] animate-bounce"
                      >
                        💖
                      </span>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => setOpened(false)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-white px-3.5 py-2 text-xs font-medium text-zinc-600 hover:bg-zinc-50 transition cursor-pointer"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>Đóng thư</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Lightbox for zoomed photo */}
      {lightboxImg && (
        <div
          onClick={() => setLightboxImg(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs"
        >
          <button
            type="button"
            onClick={() => setLightboxImg(null)}
            className="absolute right-5 top-5 rounded-full bg-white/15 p-2 text-white hover:bg-white/30"
          >
            <X className="h-5 w-5" />
          </button>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={lightboxImg}
            alt="Ảnh kỷ niệm"
            className="max-h-[85vh] max-w-full rounded-2xl shadow-2xl"
          />
        </div>
      )}
    </div>
  );
}
