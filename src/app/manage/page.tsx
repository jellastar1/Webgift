"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  Check,
  Copy,
  Edit3,
  ExternalLink,
  Gift,
  Heart,
  Plus,
  QrCode,
  Search,
  Trash2,
  X,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { HeartQRCode } from "@/components/HeartQRCode";
import { buildShareUrl, deleteGift, loadSavedGifts } from "@/lib/storage";
import { useHydrated } from "@/lib/useHydrated";
import { CustomGift } from "@/lib/types";
import { TEMPLATES } from "@/lib/templates";

export default function ManagePage() {
  const hydrated = useHydrated();
  const [refreshTick, setRefreshTick] = useState(0);
  const gifts = useMemo(() => {
    void refreshTick;
    return hydrated ? loadSavedGifts() : [];
  }, [hydrated, refreshTick]);
  const [query, setQuery] = useState("");
  const [qrTarget, setQrTarget] = useState<CustomGift | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filtered = gifts.filter((g) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      g.headline.toLowerCase().includes(q) ||
      g.recipientName.toLowerCase().includes(q) ||
      g.senderName.toLowerCase().includes(q)
    );
  });

  const handleCopy = async (gift: CustomGift) => {
    const url = buildShareUrl(gift);
    try {
      await navigator.clipboard.writeText(url);
      setCopiedId(gift.id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      // Ignore clipboard failure
    }
  };

  const handleDelete = (id: string) => {
    deleteGift(id);
    setRefreshTick((t) => t + 1);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#fff9fb]">
      <Navbar />

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 sm:px-6 py-10">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-zinc-900">
              Quản lý món quà của bạn
            </h1>
            <p className="mt-1 text-xs sm:text-sm text-zinc-500">
              Xem lại các trang quà tặng đã tạo trên trình duyệt này, lấy lại link hoặc tải mã QR trái tim.
            </p>
          </div>

          <Link
            href="/create/phong-bi-thu-tinh"
            className="inline-flex items-center gap-2 rounded-full bg-[#ff2e79] px-5 py-2.5 text-xs sm:text-sm font-bold text-white shadow-md shadow-pink-200 hover:bg-[#e11d64] transition"
          >
            <Plus className="h-4 w-4" />
            <span>Tạo quà mới</span>
          </Link>
        </div>

        {/* Search */}
        <div className="relative mb-6 max-w-md">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Tìm theo tiêu đề, tên người nhận..."
            className="w-full rounded-2xl border border-pink-100 bg-white py-2.5 pl-10 pr-4 text-sm outline-none focus:border-[#ff2e79]"
          />
        </div>

        {filtered.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-pink-200 bg-white p-12 text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-pink-50 text-[#ff2e79]">
              <Gift className="h-7 w-7" />
            </div>
            <h2 className="text-lg font-bold text-zinc-900">
              {gifts.length === 0
                ? "Bạn chưa tạo món quà nào"
                : "Không tìm thấy món quà khớp từ khóa"}
            </h2>
            <p className="mt-1.5 text-xs text-zinc-500 max-w-sm mx-auto">
              Hãy chọn một mẫu thiệp xinh xắn, viết lời chúc và tạo link + mã QR trái tim chỉ trong vài giây.
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-3">
              <Link
                href="/create/phong-bi-thu-tinh"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#ff2e79] px-6 py-2.5 text-xs font-bold text-white shadow-md shadow-pink-200 hover:bg-[#e11d64] transition"
              >
                <Heart className="h-3.5 w-3.5 fill-white" />
                <span>Tạo phong bì thư tình</span>
              </Link>
              <Link
                href="/gift/demo-phong-bi-thu-tinh"
                className="inline-flex items-center gap-1.5 rounded-full border border-pink-200 bg-white px-5 py-2.5 text-xs font-semibold text-zinc-700 hover:border-[#ff2e79]"
              >
                <span>Xem bản demo</span>
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((gift) => {
              const tpl = TEMPLATES.find((t) => t.id === gift.templateId);
              return (
                <div
                  key={gift.id}
                  className="flex flex-col justify-between rounded-3xl border border-pink-100 bg-white p-5 shadow-xs hover:shadow-md transition"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <span className="inline-flex items-center gap-1 rounded-full bg-pink-50 px-2.5 py-1 text-[11px] font-semibold text-[#ff2e79]">
                        <Heart className="h-3 w-3 fill-current" />
                        {tpl?.title || "Quà tặng"}
                      </span>
                      <span className="text-[11px] text-zinc-400">
                        {new Date(gift.createdAt).toLocaleDateString("vi-VN")}
                      </span>
                    </div>

                    <h3 className="mt-3 text-base font-bold text-zinc-900 line-clamp-1">
                      {gift.headline}
                    </h3>
                    <p className="mt-1 text-xs text-zinc-500">
                      Gửi đến: <strong className="text-zinc-800">{gift.recipientName}</strong> • Từ:{" "}
                      <strong className="text-zinc-800">{gift.senderName}</strong>
                    </p>
                    <p className="mt-2.5 text-xs leading-relaxed text-zinc-500 line-clamp-2">
                      {gift.message}
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-pink-50 pt-4">
                    <Link
                      href={`/gift/${gift.id}`}
                      className="inline-flex items-center gap-1 rounded-full bg-[#ff2e79] px-3.5 py-1.5 text-xs font-bold text-white hover:bg-[#e11d64] transition"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      <span>Mở quà</span>
                    </Link>

                    <button
                      type="button"
                      onClick={() => setQrTarget(gift)}
                      className="inline-flex items-center gap-1 rounded-full border border-pink-200 bg-white px-3 py-1.5 text-xs font-semibold text-zinc-700 hover:border-[#ff2e79] hover:text-[#ff2e79] cursor-pointer"
                    >
                      <QrCode className="h-3.5 w-3.5" />
                      <span>QR</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleCopy(gift)}
                      className="inline-flex items-center gap-1 rounded-full border border-pink-200 bg-white px-3 py-1.5 text-xs font-semibold text-zinc-700 hover:border-[#ff2e79] hover:text-[#ff2e79] cursor-pointer"
                    >
                      {copiedId === gift.id ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-600" />
                          <span>Đã chép</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>Link</span>
                        </>
                      )}
                    </button>

                    <Link
                      href={`/create/${gift.templateId}?edit=${gift.id}`}
                      className="rounded-full p-1.5 text-zinc-400 hover:bg-pink-50 hover:text-[#ff2e79] transition"
                      title="Chỉnh sửa"
                    >
                      <Edit3 className="h-4 w-4" />
                    </Link>

                    <button
                      type="button"
                      onClick={() => handleDelete(gift.id)}
                      className="ml-auto rounded-full p-1.5 text-zinc-400 hover:bg-rose-50 hover:text-rose-600 transition cursor-pointer"
                      title="Xóa món quà"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>

      <Footer />

      {/* QR Modal */}
      {qrTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4">
          <div className="relative w-full max-w-sm rounded-3xl border border-pink-100 bg-white p-6 shadow-2xl">
            <button
              type="button"
              onClick={() => setQrTarget(null)}
              className="absolute right-4 top-4 rounded-full p-2 text-zinc-400 hover:bg-pink-50 hover:text-[#ff2e79] cursor-pointer"
              aria-label="Đóng"
            >
              <X className="h-5 w-5" />
            </button>
            <h3 className="text-center text-base font-extrabold text-zinc-900 mb-2">
              {qrTarget.headline}
            </h3>
            <HeartQRCode
              value={buildShareUrl(qrTarget)}
              title={qrTarget.headline}
            />
          </div>
        </div>
      )}
    </div>
  );
}
