"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import { GiftExperience } from "./GiftExperience";
import { decodeGiftPayload, getGiftById } from "@/lib/storage";
import { useHydrated } from "@/lib/useHydrated";
import { TEMPLATES } from "@/lib/templates";
import { CustomGift } from "@/lib/types";
import { ArrowLeft, Heart, Sparkles } from "lucide-react";

export function GiftViewerClient({
  id,
  encodedPayload,
}: {
  id: string;
  encodedPayload?: string;
}) {
  const hydrated = useHydrated();

  const gift: CustomGift | null = useMemo(() => {
    if (!hydrated) return null;
    if (encodedPayload) {
      const decoded = decodeGiftPayload(encodedPayload);
      if (decoded) return decoded;
    }
    return getGiftById(id);
  }, [hydrated, id, encodedPayload]);

  if (!hydrated) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#fff5f8]">
        <div className="flex flex-col items-center gap-3 text-[#ff2e79]">
          <Heart className="h-10 w-10 fill-current animate-pulse" />
          <p className="text-sm font-semibold">Đang mở món quà của bạn...</p>
        </div>
      </div>
    );
  }

  if (!gift) {
    const fallbackTpl = TEMPLATES[0];
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#fff5f8] p-6 text-center">
        <div className="max-w-md rounded-3xl border border-pink-100 bg-white p-8 shadow-xl">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-pink-50 text-[#ff2e79]">
            <Heart className="h-7 w-7 fill-current" />
          </div>
          <h1 className="text-xl font-extrabold text-zinc-900">
            Không tìm thấy món quà này
          </h1>
          <p className="mt-2 text-xs leading-relaxed text-zinc-500">
            Có thể link đã bị thiếu dữ liệu hoặc món quà chỉ được lưu trên trình duyệt cũ. Bạn có thể xem bản demo hoặc tạo món quà mới ngay!
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Link
              href={`/create/${fallbackTpl.id}`}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#ff2e79] px-5 py-2.5 text-xs font-bold text-white shadow-md shadow-pink-200 hover:bg-[#e11d64] transition"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>Tạo quà mới</span>
            </Link>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-full border border-pink-200 bg-white px-5 py-2.5 text-xs font-semibold text-zinc-700 hover:border-[#ff2e79]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Về trang chủ</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen">
      <GiftExperience gift={gift} />

      {/* Subtle floating action bar at bottom */}
      <div className="fixed bottom-4 left-1/2 z-30 -translate-x-1/2 flex items-center gap-2 rounded-full border border-pink-200/80 bg-white/90 px-4 py-2 shadow-lg backdrop-blur-md">
        <Link
          href="/"
          className="text-xs font-semibold text-zinc-600 hover:text-[#ff2e79] transition"
        >
          Trang chủ
        </Link>
        <span className="text-pink-200">|</span>
        <Link
          href={`/create/${gift.templateId}`}
          className="inline-flex items-center gap-1 text-xs font-bold text-[#ff2e79] hover:underline"
        >
          <Sparkles className="h-3 w-3" />
          <span>Tạo món quà tương tự</span>
        </Link>
      </div>
    </div>
  );
}
