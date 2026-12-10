"use client";

import React from "react";
import { GiftTemplate } from "@/lib/types";
import { Heart, Sparkles, Snowflake, Gift } from "lucide-react";

export function TemplateArtwork({ template }: { template: GiftTemplate }) {
  if (template.themeStyle === "christmas-night") {
    return (
      <div className="relative h-full w-full overflow-hidden bg-gradient-to-br from-[#6b0f1a] via-[#991b1b] to-[#450a0a] flex items-center justify-center p-5">
        {/* Decorative snow dots */}
        <div className="absolute inset-0 opacity-40">
          <Snowflake className="absolute top-4 left-5 h-4 w-4 text-white animate-pulse" />
          <Snowflake className="absolute top-8 right-7 h-5 w-5 text-amber-200 animate-pulse" />
          <Snowflake className="absolute bottom-6 left-9 h-3.5 w-3.5 text-white" />
        </div>
        {/* Velvet Envelope */}
        <div className="relative w-48 h-32 rounded-xl bg-gradient-to-b from-[#991b1b] to-[#7f1d1d] shadow-2xl border border-amber-300/30 flex items-center justify-center">
          <div
            className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-[#b91c1c] to-[#991b1b] border-b border-amber-200/30"
            style={{ clipPath: "polygon(0 0, 100% 0, 50% 100%)" }}
          />
          <div className="relative z-10 mt-3 flex h-9 w-9 items-center justify-center rounded-full bg-amber-300 text-[#7f1d1d] shadow-md ring-2 ring-amber-100">
            <Heart className="h-4 w-4 fill-current" />
          </div>
        </div>
        <span className="absolute bottom-3 right-4 text-[11px] font-semibold text-amber-200/90 tracking-wider uppercase">
          Merry Christmas
        </span>
      </div>
    );
  }

  if (template.themeStyle === "heart-orbit-3d") {
    return (
      <div className="relative h-full w-full overflow-hidden bg-gradient-to-br from-[#2b1035] via-[#4c1d57] to-[#831843] flex items-center justify-center">
        {/* Orbit rings */}
        <div className="absolute h-40 w-40 rounded-full border border-pink-300/30" />
        <div className="absolute h-28 w-28 rounded-full border border-pink-200/40" />
        {/* Floating polaroid mini cards */}
        <div className="absolute top-5 left-8 h-12 w-10 -rotate-12 rounded-md bg-white p-1 shadow-lg">
          <div className="h-7 w-full rounded-xs bg-gradient-to-br from-pink-300 to-rose-400" />
        </div>
        <div className="absolute bottom-5 right-8 h-12 w-10 rotate-12 rounded-md bg-white p-1 shadow-lg">
          <div className="h-7 w-full rounded-xs bg-gradient-to-br from-fuchsia-300 to-pink-400" />
        </div>
        <div className="relative flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-[#ff6ba8] to-[#ff2e79] shadow-[0_0_30px_rgba(255,46,121,0.75)] animate-pulse-heart">
          <Heart className="h-8 w-8 fill-white text-white" />
        </div>
      </div>
    );
  }

  if (template.themeStyle === "birthday-sparkle") {
    return (
      <div className="relative h-full w-full overflow-hidden bg-gradient-to-br from-[#fff1f2] via-[#ffe4e6] to-[#fef3c7] flex items-center justify-center">
        <Sparkles className="absolute top-5 left-6 h-5 w-5 text-amber-400" />
        <Sparkles className="absolute bottom-6 right-7 h-5 w-5 text-pink-400" />
        <div className="relative flex flex-col items-center">
          <div className="rounded-2xl bg-white/95 px-6 py-4 shadow-lg border border-pink-100 text-center">
            <p className="text-2xl">🎂</p>
            <p
              className="mt-1 text-lg font-bold text-[#ff2e79]"
              style={{ fontFamily: "var(--font-script-vn), cursive" }}
            >
              Happy Birthday
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (template.themeStyle === "tet-blossom") {
    return (
      <div className="relative h-full w-full overflow-hidden bg-gradient-to-br from-[#b91c1c] via-[#dc2626] to-[#991b1b] flex items-center justify-center">
        <div className="absolute top-4 left-5 text-xl opacity-80">🌸</div>
        <div className="absolute bottom-4 right-5 text-xl opacity-80">🏮</div>
        <div className="rounded-2xl border border-amber-300/60 bg-amber-50/95 px-6 py-4 shadow-xl text-center">
          <p className="text-xs font-bold tracking-widest uppercase text-red-600">
            Xuân An Khang
          </p>
          <p
            className="mt-1 text-xl font-bold text-red-700"
            style={{ fontFamily: "var(--font-script-vn), cursive" }}
          >
            Chúc Mừng Năm Mới
          </p>
        </div>
      </div>
    );
  }

  // Default & Love Letter Envelope
  return (
    <div className="relative h-full w-full overflow-hidden bg-gradient-to-br from-[#fff0f6] via-[#ffe4ef] to-[#fecdd3] flex items-center justify-center p-5">
      {/* Floating mini hearts */}
      <Heart className="absolute top-4 left-6 h-4 w-4 fill-pink-400/60 text-pink-400/60 animate-float-slow" />
      <Heart className="absolute bottom-5 right-6 h-5 w-5 fill-rose-400/60 text-rose-400/60 animate-float-reverse" />
      <Gift className="absolute top-5 right-6 h-4 w-4 text-pink-400/70" />

      {/* Envelope Card */}
      <div className="relative w-48 h-32 rounded-xl bg-white shadow-xl border border-pink-200 flex items-center justify-center overflow-hidden">
        {/* Flap */}
        <div
          className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-[#ff75a8] to-[#ff4d8d]"
          style={{ clipPath: "polygon(0 0, 100% 0, 50% 100%)" }}
        />
        {/* Letter peeking */}
        <div className="absolute top-2 w-36 h-14 rounded-t-lg bg-[#fff9fb] border border-pink-100 shadow-xs flex items-start justify-center pt-2">
          <span className="text-[10px] font-semibold text-pink-500">
            Gửi người thương ♥
          </span>
        </div>
        {/* Wax seal */}
        <div className="relative z-10 mt-5 flex h-9 w-9 items-center justify-center rounded-full bg-[#ff2e79] text-white shadow-md ring-2 ring-white">
          <Heart className="h-4 w-4 fill-current" />
        </div>
      </div>
    </div>
  );
}
