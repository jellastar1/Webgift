"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ChevronRight,
  ExternalLink,
  Gift,
  Heart,
  Headphones,
  Search,
  Share2,
  ShieldCheck,
  Sparkles,
  Star,
  Users,
  Wand2,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { TemplateArtwork } from "@/components/TemplateArtwork";
import { useApp } from "@/components/AppProvider";
import { CATEGORIES, INITIAL_REVIEWS, TEMPLATES } from "@/lib/templates";
import { loadReviews, saveReview } from "@/lib/storage";
import { useHydrated } from "@/lib/useHydrated";
import { CategoryId, ReviewItem } from "@/lib/types";

export default function HomePage() {
  const { locale, user, openAuthModal } = useApp();
  const hydrated = useHydrated();

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<CategoryId>("all");

  // Reviews state
  const [customReviews, setCustomReviews] = useState<ReviewItem[] | null>(null);
  const reviews = useMemo(
    () => customReviews ?? (hydrated ? loadReviews() : INITIAL_REVIEWS),
    [customReviews, hydrated]
  );
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [comment, setComment] = useState("");
  const [reviewSubmitted, setReviewSubmitted] = useState(false);

  const filteredTemplates = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return TEMPLATES.filter((t) => {
      const matchesCat =
        selectedCategory === "all" || t.category === selectedCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        t.title.toLowerCase().includes(q) ||
        t.titleEn.toLowerCase().includes(q) ||
        t.description.toLowerCase().includes(q) ||
        t.descriptionEn.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q)
      );
    });
  }, [searchQuery, selectedCategory]);

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      openAuthModal();
      return;
    }
    if (!comment.trim()) return;
    const newReview: ReviewItem = {
      id: `rev-${Date.now()}`,
      author: user.name,
      rating,
      comment: comment.trim(),
      createdAt: locale === "vi" ? "Vừa xong" : "Just now",
      badge: locale === "vi" ? "Người dùng đã xác thực" : "Verified user",
    };
    const updated = saveReview(newReview);
    setCustomReviews(updated);
    setComment("");
    setRating(5);
    setReviewSubmitted(true);
    setTimeout(() => setReviewSubmitted(false), 3000);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#fff9fb]">
      <Navbar />

      <main className="flex-1">
        {/* 1. HERO SECTION */}
        <section className="relative overflow-hidden bg-gradient-to-b from-[#fff2f7] via-[#fff7fa] to-[#fff9fb] pt-10 pb-16 sm:pt-14 sm:pb-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
              {/* Left Copy */}
              <div className="lg:col-span-6 space-y-6">
                <div className="inline-flex items-center gap-2 rounded-full border border-pink-200 bg-[#ffeaf2] px-4 py-1.5 text-xs font-semibold text-[#ff2e79]">
                  <Heart className="h-3.5 w-3.5 fill-current" />
                  <span>
                    {locale === "vi"
                      ? "Tạo món quà từ trái tim"
                      : "Craft gifts from the heart"}
                  </span>
                </div>

                <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-extrabold leading-[1.12] tracking-tight text-zinc-900">
                  {locale === "vi" ? (
                    <>
                      Không chỉ là món quà.{" "}
                      <span className="text-[#ff2e79]">
                        Mà là một phần trái tim bạn gửi đi.
                      </span>
                    </>
                  ) : (
                    <>
                      Not just a gift.{" "}
                      <span className="text-[#ff2e79]">
                        A piece of your heart sent with love.
                      </span>
                    </>
                  )}
                </h1>

                <p className="max-w-lg text-base sm:text-lg leading-relaxed text-zinc-500">
                  {locale === "vi"
                    ? "Một cách dịu dàng để gửi yêu thương và lưu giữ những điều đáng nhớ qua thiệp điện tử, nhạc nền và mã QR hình trái tim."
                    : "A gentle way to send affection and preserve unforgettable moments with interactive cards, music, and heart QR codes."}
                </p>

                <div className="flex flex-wrap items-center gap-3.5 pt-1">
                  <Link
                    href="/create/phong-bi-thu-tinh"
                    className="inline-flex items-center gap-2 rounded-full bg-[#ff2e79] px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-pink-300/60 hover:bg-[#e11d64] hover:-translate-y-0.5 transition"
                  >
                    <span>
                      {locale === "vi" ? "Tạo quà tặng ngay" : "Create a gift now"}
                    </span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/gift/demo-phong-bi-thu-tinh"
                    className="inline-flex items-center gap-2 rounded-full border border-pink-200 bg-white px-6 py-3.5 text-sm font-semibold text-zinc-700 hover:border-[#ff2e79] hover:text-[#ff2e79] transition"
                  >
                    <ExternalLink className="h-4 w-4" />
                    <span>{locale === "vi" ? "Xem mẫu thư tình" : "Preview love letter"}</span>
                  </Link>
                </div>

                {/* Social proof strip */}
                <div className="flex flex-wrap items-center gap-4 pt-3">
                  <div className="flex -space-x-2.5">
                    {[
                      "bg-rose-400",
                      "bg-pink-500",
                      "bg-fuchsia-400",
                      "bg-amber-400",
                    ].map((bg, i) => (
                      <div
                        key={i}
                        className={`flex h-9 w-9 items-center justify-center rounded-full ${bg} text-xs font-bold text-white ring-2 ring-white`}
                      >
                        {["MA", "HN", "TV", "KL"][i]}
                      </div>
                    ))}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-zinc-900">
                      +122K{" "}
                      <span className="font-medium text-zinc-600">
                        {locale === "vi"
                          ? "người đã tạo quà tặng cùng LoveGift"
                          : "people created gifts with LoveGift"}
                      </span>
                    </p>
                    <div className="mt-0.5 flex items-center gap-1.5 text-xs text-zinc-500">
                      <span className="flex text-amber-400">
                        {"★★★★★"}
                      </span>
                      <span className="font-semibold text-zinc-700">4.8/5</span>
                      <span>
                        {locale === "vi" ? "từ 538 đánh giá" : "from 538 reviews"}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Orbital 3D Heart Illustration */}
              <div className="lg:col-span-6 relative flex h-[370px] sm:h-[430px] items-center justify-center">
                {/* Concentric orbital rings */}
                <div className="absolute h-[320px] w-[320px] sm:h-[380px] sm:w-[380px] rounded-full border border-pink-200/70" />
                <div className="absolute h-[240px] w-[240px] sm:h-[280px] sm:w-[280px] rounded-full border border-pink-300/60" />
                <div className="absolute h-[160px] w-[160px] rounded-full border border-pink-300/70 bg-pink-100/25" />

                {/* Center glossy 3D pink heart */}
                <div className="relative z-10 flex h-32 w-32 sm:h-36 sm:w-36 items-center justify-center rounded-full bg-gradient-to-br from-[#ff85b3] via-[#ff2e79] to-[#e11d64] shadow-[0_20px_50px_rgba(255,46,121,0.45)] animate-pulse-heart">
                  <div className="absolute top-3 left-5 h-7 w-12 -rotate-12 rounded-full bg-white/35 blur-[2px]" />
                  <Heart className="h-16 w-16 fill-white text-white drop-shadow" />
                </div>

                {/* Floating polaroid memory cards */}
                <div className="absolute top-3 left-4 sm:left-10 w-24 sm:w-28 -rotate-6 rounded-2xl bg-white p-2 shadow-xl border border-pink-100 animate-float-slow">
                  <div className="h-20 sm:h-24 w-full rounded-xl bg-gradient-to-br from-rose-200 via-pink-300 to-fuchsia-200 flex items-center justify-center">
                    <Heart className="h-7 w-7 fill-white/80 text-white" />
                  </div>
                  <p className="mt-1.5 text-center text-[10px] font-semibold text-zinc-500">
                    Kỷ niệm đẹp
                  </p>
                </div>

                <div className="absolute top-2 right-4 sm:right-8 w-28 sm:w-32 rotate-6 rounded-2xl bg-white p-2 shadow-xl border border-pink-100 animate-float-reverse">
                  <div className="h-24 sm:h-28 w-full rounded-xl bg-gradient-to-br from-pink-200 via-rose-300 to-amber-100 flex items-center justify-center">
                    <Sparkles className="h-8 w-8 text-white" />
                  </div>
                  <p className="mt-1.5 text-center text-[10px] font-semibold text-zinc-500">
                    Ngày chung đôi
                  </p>
                </div>

                <div className="hidden sm:block absolute bottom-4 right-10 w-28 -rotate-3 rounded-2xl bg-white p-2 shadow-xl border border-pink-100 animate-float-slow">
                  <div className="h-20 w-full rounded-xl bg-gradient-to-br from-amber-200 via-pink-200 to-rose-300 flex items-center justify-center">
                    <Gift className="h-7 w-7 text-white" />
                  </div>
                </div>

                {/* Floating Speech Bubbles */}
                <div className="absolute right-0 sm:right-2 top-1/2 -translate-y-4 rounded-2xl bg-white px-4 py-2 text-xs font-semibold text-zinc-700 shadow-lg border border-pink-100 animate-float-reverse">
                  I love you <span className="text-[#ff2e79]">♥</span>
                </div>

                <div className="absolute bottom-8 left-2 sm:left-6 rounded-2xl bg-white px-4 py-2 text-xs font-semibold text-zinc-700 shadow-lg border border-pink-100 animate-float-slow">
                  You make me happy <span className="text-[#ff2e79]">♥</span>
                </div>

                <div className="absolute bottom-2 left-1/2 -translate-x-8 rounded-full bg-white px-3.5 py-1.5 text-[11px] font-semibold text-[#ff2e79] shadow-md border border-pink-100">
                  Forever ♥
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. SEARCH, CATEGORIES & TEMPLATES GRID */}
        <section id="san-pham" className="mx-auto max-w-6xl px-4 sm:px-6 pb-20">
          <div className="rounded-[32px] border border-pink-100 bg-gradient-to-b from-[#fff3f8] to-white p-5 sm:p-8 shadow-sm">
            {/* Search bar */}
            <div className="relative">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-zinc-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={
                  locale === "vi"
                    ? "Tìm kiếm mẫu (VD: Valentine, sinh nhật, Noel, phong bì...)"
                    : "Search templates (e.g. Valentine, birthday, Noel, envelope...)"
                }
                className="w-full rounded-2xl border border-pink-100 bg-white py-3.5 pl-12 pr-4 text-sm text-zinc-800 shadow-xs outline-none placeholder:text-zinc-400 focus:border-[#ff2e79] focus:ring-2 focus:ring-pink-100"
              />
            </div>

            {/* Category filter pills */}
            <div className="mt-5 flex items-center gap-2 overflow-x-auto pb-2">
              {CATEGORIES.map((cat) => {
                const active = selectedCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition cursor-pointer ${
                      active
                        ? "bg-[#ff2e79] text-white shadow-md shadow-pink-200"
                        : "border border-pink-100 bg-white text-zinc-700 hover:border-pink-300 hover:text-[#ff2e79]"
                    }`}
                  >
                    <span>{cat.emoji}</span>
                    <span>{locale === "vi" ? cat.labelVi : cat.labelEn}</span>
                  </button>
                );
              })}
            </div>

            <p className="mt-4 text-xs font-medium text-zinc-500">
              {locale === "vi"
                ? `Tìm thấy ${filteredTemplates.length} sản phẩm`
                : `Found ${filteredTemplates.length} templates`}
            </p>

            {/* Templates 3-col grid */}
            {filteredTemplates.length === 0 ? (
              <div className="mt-8 rounded-2xl border border-dashed border-pink-200 bg-white py-14 text-center">
                <p className="text-sm font-medium text-zinc-500">
                  {locale === "vi"
                    ? "Chưa tìm thấy mẫu phù hợp. Thử từ khóa khác nhé!"
                    : "No matching templates found. Try another keyword!"}
                </p>
              </div>
            ) : (
              <div className="mt-5 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {filteredTemplates.map((tpl) => (
                  <div
                    key={tpl.id}
                    className="group flex flex-col overflow-hidden rounded-3xl border border-pink-100 bg-white shadow-sm hover:shadow-xl hover:shadow-pink-100/70 hover:-translate-y-1 transition duration-300"
                  >
                    {/* Preview artwork */}
                    <div className="relative h-48 w-full overflow-hidden">
                      <TemplateArtwork template={tpl} />
                      <span
                        className={`absolute right-3 top-3 rounded-full px-3 py-1 text-[11px] font-bold shadow-sm ${
                          tpl.isFree
                            ? "bg-[#ff2e79] text-white"
                            : "bg-white/95 text-zinc-800"
                        }`}
                      >
                        {locale === "vi" ? tpl.priceLabel : tpl.priceLabelEn}
                      </span>
                      {tpl.badgeText && (
                        <span className="absolute left-3 top-3 rounded-full bg-amber-300 px-2.5 py-0.5 text-[10px] font-extrabold text-zinc-900">
                          {tpl.badgeText}
                        </span>
                      )}
                    </div>

                    {/* Card body */}
                    <div className="flex flex-1 flex-col justify-between p-5">
                      <div>
                        <h3 className="text-base font-bold text-zinc-900 group-hover:text-[#ff2e79] transition-colors">
                          {locale === "vi" ? tpl.title : tpl.titleEn}
                        </h3>
                        <p className="mt-1.5 text-xs leading-relaxed text-zinc-500 line-clamp-2">
                          {locale === "vi" ? tpl.description : tpl.descriptionEn}
                        </p>
                      </div>

                      <div className="mt-5 flex items-center gap-2.5">
                        <Link
                          href={`/create/${tpl.id}`}
                          className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-full bg-[#ff4d8d] py-2.5 px-4 text-xs font-bold text-white shadow-sm shadow-pink-200 hover:bg-[#ff2e79] transition"
                        >
                          <span>
                            {locale === "vi" ? "Tạo quà tặng" : "Create gift"}
                          </span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Link>

                        {tpl.hasDemoButton && (
                          <Link
                            href={`/gift/demo-${tpl.id}`}
                            className="inline-flex items-center justify-center gap-1 rounded-full border border-zinc-200 bg-white px-3.5 py-2.5 text-xs font-semibold text-zinc-700 hover:border-[#ff2e79] hover:text-[#ff2e79] transition"
                          >
                            <ExternalLink className="h-3.5 w-3.5" />
                            <span>{locale === "vi" ? "Xem mẫu" : "Demo"}</span>
                          </Link>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* 3. STATS / METRICS SECTION */}
        <section className="mx-auto max-w-6xl px-4 sm:px-6 pb-20">
          <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12 mb-10">
            <div className="md:col-span-6 space-y-3">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-zinc-900 leading-snug">
                {locale === "vi"
                  ? "Lan tỏa yêu thương qua từng món quà số hóa"
                  : "Spreading affection through meaningful digital keepsakes"}
              </h2>
              <p className="text-sm leading-relaxed text-zinc-500 max-w-md">
                {locale === "vi"
                  ? "Hàng triệu cảm xúc đã được gửi đi bằng những món quà số hóa đầy ý nghĩa."
                  : "Thousands of heartfelt emotions delivered through personalized digital gifts."}
              </p>
            </div>

            {/* Decorative pink 3D bars + heart */}
            <div className="md:col-span-6 flex items-end justify-center md:justify-end gap-3 h-40">
              {[42, 62, 84, 108, 134].map((h, i) => (
                <div
                  key={i}
                  style={{ height: `${h}px` }}
                  className="w-8 sm:w-10 rounded-t-xl bg-gradient-to-t from-pink-200 via-pink-400 to-[#ff2e79] opacity-85 shadow-md"
                />
              ))}
              <div className="mb-14 -ml-28 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-[#ff75a8] to-[#ff2e79] text-white shadow-xl shadow-pink-300/60 animate-float-slow">
                <Heart className="h-8 w-8 fill-white" />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
            {[
              {
                icon: Users,
                value: "148.513+",
                label: locale === "vi" ? "Người dùng" : "Happy users",
                sub:
                  locale === "vi"
                    ? "Đã tin tưởng và sử dụng LoveGift"
                    : "Trusted and loved LoveGift",
              },
              {
                icon: Gift,
                value: "30.719+",
                label: locale === "vi" ? "Website đã tạo" : "Gifts created",
                sub:
                  locale === "vi"
                    ? "Những món quà độc đáo đã được tạo ra"
                    : "Unique digital gifts shared",
              },
              {
                icon: Star,
                value: "4.6 /5",
                label: locale === "vi" ? "Đánh giá trung bình" : "Average rating",
                sub:
                  locale === "vi"
                    ? "Từ hàng ngàn người dùng hài lòng"
                    : "From thousands of satisfied users",
              },
            ].map((stat, idx) => {
              const Icon = stat.icon;
              return (
                <div
                  key={idx}
                  className="rounded-3xl border border-pink-100 bg-white p-6 shadow-xs hover:shadow-md transition"
                >
                  <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-2xl bg-pink-50 text-[#ff2e79]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <p className="text-3xl font-extrabold text-[#ff2e79]">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-sm font-bold text-zinc-900">
                    {stat.label}
                  </p>
                  <p className="mt-0.5 text-xs text-zinc-400">{stat.sub}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* 4. 3-STEP PROCESS SECTION */}
        <section
          id="quy-trinh"
          className="bg-gradient-to-b from-[#fff5f8] to-white py-20"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="text-center max-w-2xl mx-auto">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-pink-200 bg-pink-50 px-3.5 py-1 text-xs font-semibold text-[#ff2e79]">
                ★{" "}
                {locale === "vi"
                  ? "Dễ dàng & Nhanh chóng"
                  : "Fast & Effortless"}
              </span>
              <h2 className="mt-4 text-3xl sm:text-4xl font-extrabold text-zinc-900">
                {locale === "vi" ? (
                  <>
                    Chỉ <span className="text-[#ff2e79]">3 bước</span> để tạo một món quà
                  </>
                ) : (
                  <>
                    Only <span className="text-[#ff2e79]">3 steps</span> to create a gift
                  </>
                )}
              </h2>
              <p className="mt-2.5 text-sm text-zinc-500">
                {locale === "vi"
                  ? "Không cần biết lập trình. Không cần thiết kế."
                  : "No coding required. No design skills needed."}
              </p>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
              {[
                {
                  num: "01",
                  icon: Sparkles,
                  title: locale === "vi" ? "Bước 1: Chọn mẫu" : "Step 1: Pick a template",
                  desc:
                    locale === "vi"
                      ? "Chọn mẫu website phù hợp với dịp: Sinh nhật, Valentine, Giáng Sinh, Tết, Kỷ niệm... Nhẹ nhàng, sáng tạo, không áp lực."
                      : "Pick a theme for Valentine, Birthday, Christmas, Lunar New Year, or Anniversary.",
                },
                {
                  num: "02",
                  icon: Wand2,
                  title: locale === "vi" ? "Bước 2: Nhập nội dung" : "Step 2: Personalize",
                  desc:
                    locale === "vi"
                      ? "Thêm lời chúc, hình ảnh kỷ niệm, chọn hiệu ứng tim/tuyết rơi và nhạc nền để món quà trở nên thật riêng biệt."
                      : "Write your letter, add photos, choose falling hearts or snow, and pick a melody.",
                },
                {
                  num: "03",
                  icon: Share2,
                  title:
                    locale === "vi"
                      ? "Bước 3: Tạo link & mã QR"
                      : "Step 3: Share link & QR",
                  desc:
                    locale === "vi"
                      ? "Nhận ngay link chia sẻ và mã QR hình trái tim đẹp mắt để gửi tặng người thương chỉ trong vài giây."
                      : "Get your shareable link and downloadable heart QR code in seconds.",
                },
              ].map((step, i) => {
                const Icon = step.icon;
                return (
                  <div
                    key={step.num}
                    className="relative rounded-3xl border border-pink-100 bg-white p-7 shadow-xs hover:shadow-lg transition"
                  >
                    <div className="flex items-center justify-between">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#ff2e79] text-sm font-extrabold text-white shadow-md shadow-pink-200">
                        {step.num}
                      </span>
                      {i < 2 && (
                        <div className="hidden md:block flex-1 ml-4 border-t-2 border-dashed border-pink-200" />
                      )}
                    </div>

                    <div className="mt-5 flex h-10 w-10 items-center justify-center rounded-xl bg-pink-50 text-[#ff2e79]">
                      <Icon className="h-5 w-5" />
                    </div>

                    <h3 className="mt-4 text-base font-bold text-zinc-900">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-zinc-500">
                      {step.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 5. ABOUT / MISSION SECTION */}
        <section id="ve-chung-toi" className="mx-auto max-w-6xl px-4 sm:px-6 py-20">
          <div className="rounded-[32px] border border-pink-100 bg-gradient-to-br from-[#fff5f8] via-white to-[#fff0f6] p-7 sm:p-12">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-7 space-y-5">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-pink-200 bg-pink-50 px-3.5 py-1 text-xs font-semibold text-[#ff2e79]">
                  <Heart className="h-3.5 w-3.5 fill-current" />
                  <span>{locale === "vi" ? "Về LoveGift" : "About LoveGift"}</span>
                </span>

                <h2 className="text-3xl sm:text-4xl font-extrabold leading-tight text-zinc-900">
                  {locale === "vi" ? (
                    <>
                      Chúng tôi tin rằng, cảm xúc xứng đáng được{" "}
                      <span className="text-[#ff2e79]">nâng niu.</span>
                    </>
                  ) : (
                    <>
                      We believe genuine emotions deserve to be{" "}
                      <span className="text-[#ff2e79]">cherished.</span>
                    </>
                  )}
                </h2>

                <p className="text-sm leading-relaxed text-zinc-500 max-w-xl">
                  {locale === "vi"
                    ? "LoveGift ra đời với sứ mệnh giúp mọi người dễ dàng tạo nên những món quà số hóa độc đáo, chứa đựng tình cảm chân thành và ý nghĩa riêng biệt."
                    : "LoveGift was created to help anyone craft unique digital keepsakes filled with sincerity and personal memories."}
                </p>

                <p className="text-xs italic font-medium text-zinc-600">
                  <span className="text-[#ff2e79] not-italic mr-1.5">●</span>
                  {locale === "vi"
                    ? "Mỗi món quà là một câu chuyện. Mỗi câu chuyện là một kỷ niệm."
                    : "Every gift is a story. Every story is a lasting memory."}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 pt-4">
                  {[
                    {
                      icon: Heart,
                      title:
                        locale === "vi"
                          ? "Tỉ tế trong từng chi tiết"
                          : "Thoughtful details",
                      desc:
                        locale === "vi"
                          ? "Trải nghiệm đơn giản, thiết kế tinh tế"
                          : "Simple flow with refined aesthetics",
                    },
                    {
                      icon: ShieldCheck,
                      title:
                        locale === "vi" ? "Bảo mật & tin cậy" : "Private & reliable",
                      desc:
                        locale === "vi"
                          ? "Thông tin của bạn luôn được tôn trọng"
                          : "Your memories stay yours",
                    },
                    {
                      icon: Headphones,
                      title: locale === "vi" ? "Luôn đồng hành" : "Always ready",
                      desc:
                        locale === "vi"
                          ? "Tạo và chỉnh sửa mọi lúc trên mọi thiết bị"
                          : "Create and share on any device",
                    },
                  ].map((item, idx) => {
                    const Icon = item.icon;
                    return (
                      <div key={idx} className="space-y-2">
                        <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-pink-200 bg-white text-[#ff2e79]">
                          <Icon className="h-4 w-4" />
                        </div>
                        <h4 className="text-xs font-bold text-zinc-900">
                          {item.title}
                        </h4>
                        <p className="text-[11px] leading-relaxed text-zinc-500">
                          {item.desc}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Right 3D Gift Box Graphic */}
              <div className="lg:col-span-5 flex items-center justify-center">
                <div className="relative flex h-72 w-72 items-center justify-center">
                  <div className="absolute h-64 w-64 rounded-full bg-pink-200/40 blur-2xl" />
                  <div className="relative flex flex-col items-center">
                    <div className="z-10 -mb-5 flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-[#ff85b3] to-[#ff2e79] text-white shadow-[0_12px_35px_rgba(255,46,121,0.55)] animate-float-slow">
                      <Heart className="h-12 w-12 fill-white" />
                    </div>
                    <div className="relative h-32 w-40 rounded-2xl bg-gradient-to-b from-[#ff9ec4] to-[#ff5e99] shadow-2xl border border-pink-200 flex items-center justify-center">
                      <div className="absolute inset-y-0 w-7 bg-white/45" />
                      <div className="absolute -top-3 inset-x-[-6px] h-8 rounded-xl bg-gradient-to-r from-[#ff75a8] to-[#ff4d8d] shadow-md" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 6. REVIEW / FEEDBACK SECTION */}
        <section id="danh-gia" className="mx-auto max-w-6xl px-4 sm:px-6 pb-20">
          <div className="rounded-[32px] border border-pink-100 bg-gradient-to-br from-[#ffe8f1] via-[#fff5f8] to-white p-7 sm:p-11">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
              <div className="lg:col-span-5 flex flex-col justify-between">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-pink-200 bg-white/80 px-3.5 py-1 text-xs font-semibold text-[#ff2e79]">
                    <Heart className="h-3.5 w-3.5 fill-current" />
                    <span>
                      {locale === "vi" ? "Gửi đánh giá của bạn" : "Share your review"}
                    </span>
                  </span>
                  <h2 className="mt-4 text-2xl sm:text-3xl font-extrabold text-zinc-900">
                    {locale === "vi"
                      ? "Chia sẻ trải nghiệm của bạn"
                      : "Share your experience"}
                  </h2>
                  <p className="mt-2 text-xs leading-relaxed text-zinc-500">
                    {locale === "vi"
                      ? "Đánh giá của bạn giúp LoveGift ngày càng hoàn thiện và mang lại những món quà ý nghĩa hơn."
                      : "Your feedback helps us craft even better digital gifts."}
                  </p>
                </div>

                {/* Cute envelope visual */}
                <div className="mt-8 hidden lg:flex items-center gap-3">
                  <div className="flex h-16 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-pink-300 to-[#ff2e79] text-white shadow-lg -rotate-6">
                    <Heart className="h-7 w-7 fill-white" />
                  </div>
                  <p className="text-xs font-medium text-pink-600/80">
                    ♥ {reviews.length} {locale === "vi" ? "đánh giá gần đây" : "recent reviews"}
                  </p>
                </div>
              </div>

              <form onSubmit={handleReviewSubmit} className="lg:col-span-7 space-y-4">
                <div>
                  <p className="text-xs font-bold text-zinc-700 mb-2">
                    {locale === "vi"
                      ? "Bạn hài lòng với LoveGift chứ?"
                      : "How satisfied are you with LoveGift?"}
                  </p>
                  <div className="flex items-center gap-1.5">
                    {[1, 2, 3, 4, 5].map((star) => {
                      const active = star <= (hoverRating || rating);
                      return (
                        <button
                          key={star}
                          type="button"
                          onMouseEnter={() => setHoverRating(star)}
                          onMouseLeave={() => setHoverRating(0)}
                          onClick={() => setRating(star)}
                          className="p-0.5 transition hover:scale-110 cursor-pointer"
                          aria-label={`${star} sao`}
                        >
                          <Star
                            className={`h-6 w-6 ${
                              active
                                ? "fill-[#ff2e79] text-[#ff2e79]"
                                : "text-pink-200"
                            }`}
                          />
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-zinc-700 mb-1.5">
                    {locale === "vi"
                      ? "Chia sẻ cảm nhận của bạn *"
                      : "Write your review *"}
                  </label>
                  <div className="relative">
                    <textarea
                      rows={4}
                      maxLength={500}
                      value={comment}
                      onChange={(e) => setComment(e.target.value)}
                      placeholder={
                        locale === "vi"
                          ? "Hãy chia sẻ trải nghiệm của bạn với LoveGift..."
                          : "Tell us about your gift experience..."
                      }
                      className="w-full rounded-2xl border border-pink-100 bg-white p-4 text-sm text-zinc-800 outline-none focus:border-[#ff2e79] focus:ring-2 focus:ring-pink-100"
                    />
                    <span className="absolute bottom-3 right-3.5 text-[11px] text-zinc-400">
                      {comment.length}/500
                    </span>
                  </div>
                </div>

                {!user && (
                  <p className="text-xs text-zinc-500">
                    {locale === "vi" ? "Cần " : "Please "}
                    <button
                      type="button"
                      onClick={openAuthModal}
                      className="font-semibold text-[#ff2e79] underline cursor-pointer"
                    >
                      {locale === "vi" ? "đăng nhập" : "sign in"}
                    </button>
                    {locale === "vi" ? " để gửi đánh giá" : " to submit a review"}
                  </p>
                )}

                <div className="flex items-center gap-3">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#ff2e79] px-6 py-2.5 text-xs font-bold text-white shadow-md shadow-pink-200 hover:bg-[#e11d64] transition cursor-pointer"
                  >
                    <span>{locale === "vi" ? "Gửi đánh giá" : "Submit review"}</span>
                    <ChevronRight className="h-4 w-4" />
                  </button>
                  {reviewSubmitted && (
                    <span className="text-xs font-semibold text-emerald-600">
                      {locale === "vi"
                        ? "Đã đăng đánh giá! Cảm ơn bạn ♥"
                        : "Review posted! Thank you ♥"}
                    </span>
                  )}
                </div>
              </form>
            </div>

            {/* Recent review cards */}
            <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3 border-t border-pink-100 pt-7">
              {reviews.slice(0, 3).map((rev) => (
                <div
                  key={rev.id}
                  className="rounded-2xl border border-pink-100 bg-white p-4 shadow-2xs"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-zinc-900">
                      {rev.author}
                    </span>
                    <span className="text-xs text-[#ff2e79]">
                      {"★".repeat(rev.rating)}
                    </span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-zinc-600 line-clamp-3">
                    {rev.comment}
                  </p>
                  <div className="mt-3 flex items-center justify-between text-[10px] text-zinc-400">
                    <span>{rev.badge || "LoveGift"}</span>
                    <span>{rev.createdAt}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
