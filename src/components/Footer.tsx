"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, Mail, MessageCircleHeart, Sparkles, X } from "lucide-react";
import { BrandLogo } from "./Navbar";
import { useApp } from "./AppProvider";

export function Footer() {
  const { locale } = useApp();
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
    setTimeout(() => setSubscribed(false), 3500);
  };

  return (
    <footer className="border-t border-pink-100 bg-white pt-14 pb-8 text-sm text-zinc-600">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Left brand + newsletter */}
          <div className="md:col-span-5 space-y-5">
            <BrandLogo />
            <p className="max-w-xs text-xs leading-relaxed text-zinc-500">
              {locale === "vi"
                ? "LoveGift giúp bạn tạo ra những món quà số hóa ý nghĩa và độc đáo, gửi gắm yêu thương đến những người quan trọng."
                : "LoveGift helps you craft heartfelt digital keepsakes and interactive greeting cards for the people you cherish."}
            </p>

            {/* Social icons */}
            <div className="flex items-center gap-2.5">
              {["f", "♪", "◎", "✉"].map((icon, idx) => (
                <a
                  key={idx}
                  href="#san-pham"
                  className="flex h-9 w-9 items-center justify-center rounded-xl bg-pink-50 text-zinc-500 hover:bg-[#ff2e79] hover:text-white transition"
                  aria-label="Social"
                >
                  {icon === "✉" ? <Mail className="h-4 w-4" /> : <span>{icon}</span>}
                </a>
              ))}
            </div>

            <div className="pt-2">
              <p className="font-semibold text-zinc-900">
                {locale === "vi" ? "Đăng ký nhận tin" : "Newsletter"}
              </p>
              <p className="mt-1 text-xs text-zinc-500">
                {locale === "vi"
                  ? "Nhận ngay mẫu mới và cảm hứng quà tặng mỗi tuần từ LoveGift."
                  : "Get new gift templates and weekly inspiration from LoveGift."}
              </p>
              <form onSubmit={handleSubscribe} className="mt-3 flex max-w-xs items-center gap-2">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={locale === "vi" ? "Nhập email của bạn" : "Enter your email"}
                  className="w-full rounded-xl border border-pink-100 bg-pink-50/60 px-3.5 py-2.5 text-xs outline-none focus:border-[#ff2e79] focus:bg-white"
                />
                <button
                  type="submit"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#ff2e79] text-white shadow-sm shadow-pink-200 hover:bg-[#e11d64] transition cursor-pointer"
                  aria-label="Đăng ký"
                >
                  {subscribed ? (
                    <Check className="h-4 w-4" />
                  ) : (
                    <ArrowRight className="h-4 w-4" />
                  )}
                </button>
              </form>
              {subscribed && (
                <p className="mt-1.5 text-xs font-medium text-emerald-600">
                  {locale === "vi"
                    ? "Đã đăng ký thành công! Cảm ơn bạn ♥"
                    : "Subscribed! Thank you ♥"}
                </p>
              )}
            </div>
          </div>

          {/* Link columns */}
          <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
            <div>
              <h4 className="font-semibold text-zinc-900 mb-3">
                {locale === "vi" ? "Khám phá" : "Explore"}
              </h4>
              <ul className="space-y-2.5 text-xs text-zinc-500">
                <li>
                  <Link href="/#san-pham" className="hover:text-[#ff2e79]">
                    {locale === "vi" ? "Sản phẩm" : "Templates"}
                  </Link>
                </li>
                <li>
                  <Link href="/create/sinh-nhat-lung-linh" className="hover:text-[#ff2e79]">
                    {locale === "vi" ? "Website sinh nhật" : "Birthday website"}
                  </Link>
                </li>
                <li>
                  <Link href="/create/phong-bi-thu-tinh" className="hover:text-[#ff2e79]">
                    {locale === "vi" ? "Phong bì thư tình" : "Love letter envelope"}
                  </Link>
                </li>
                <li>
                  <Link href="/#quy-trinh" className="hover:text-[#ff2e79]">
                    {locale === "vi" ? "Ý tưởng quà tặng" : "Gift ideas"}
                  </Link>
                </li>
                <li>
                  <Link href="/manage" className="hover:text-[#ff2e79]">
                    {locale === "vi" ? "Quản lý quà tặng" : "Manage gifts"}
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-zinc-900 mb-3">
                {locale === "vi" ? "Hỗ trợ" : "Support"}
              </h4>
              <ul className="space-y-2.5 text-xs text-zinc-500">
                <li>
                  <Link href="/#quy-trinh" className="hover:text-[#ff2e79]">
                    {locale === "vi" ? "Hướng dẫn tạo quà" : "How to create"}
                  </Link>
                </li>
                <li>
                  <Link href="/gift/demo-phong-bi-thu-tinh" className="hover:text-[#ff2e79]">
                    {locale === "vi" ? "Xem bản demo" : "Live demo"}
                  </Link>
                </li>
                <li>
                  <Link href="/#danh-gia" className="hover:text-[#ff2e79]">
                    {locale === "vi" ? "Gửi đánh giá" : "Leave a review"}
                  </Link>
                </li>
                <li>
                  <Link href="/manage" className="hover:text-[#ff2e79]">
                    {locale === "vi" ? "Lấy lại link & QR" : "Recover link & QR"}
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-zinc-900 mb-3">
                {locale === "vi" ? "Về LoveGift" : "About LoveGift"}
              </h4>
              <ul className="space-y-2.5 text-xs text-zinc-500">
                <li>
                  <Link href="/#ve-chung-toi" className="hover:text-[#ff2e79]">
                    {locale === "vi" ? "Về chúng tôi" : "About us"}
                  </Link>
                </li>
                <li>
                  <Link href="/#ve-chung-toi" className="hover:text-[#ff2e79]">
                    {locale === "vi" ? "Câu chuyện thương hiệu" : "Brand story"}
                  </Link>
                </li>
                <li>
                  <Link href="/#danh-gia" className="hover:text-[#ff2e79]">
                    {locale === "vi" ? "Cảm nhận người dùng" : "Testimonials"}
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-pink-100 pt-6 text-xs text-zinc-400">
          <p>© 2026 LoveGift. Made with ♥ for heartfelt moments.</p>
          <div className="flex items-center gap-4">
            <Link href="/#ve-chung-toi" className="hover:text-[#ff2e79]">
              {locale === "vi" ? "Chính sách bảo mật" : "Privacy"}
            </Link>
            <span>•</span>
            <Link href="/#ve-chung-toi" className="hover:text-[#ff2e79]">
              {locale === "vi" ? "Điều khoản sử dụng" : "Terms"}
            </Link>
          </div>
        </div>
      </div>

      {/* Floating Support Chat Bubble */}
      <div className="fixed bottom-5 right-5 z-40">
        {chatOpen && (
          <div className="mb-3 w-72 rounded-2xl border border-pink-100 bg-white p-4 shadow-2xl">
            <div className="flex items-center justify-between border-b border-pink-50 pb-2.5">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-[#ff2e79]" />
                <span className="text-xs font-bold text-zinc-900">
                  {locale === "vi" ? "Trợ lý LoveGift" : "LoveGift Assistant"}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setChatOpen(false)}
                className="text-zinc-400 hover:text-zinc-700 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-zinc-600">
              {locale === "vi"
                ? "Bạn có thể chọn bất kỳ mẫu nào để thử ngay! Món quà tạo xong sẽ có link riêng và mã QR hình trái tim tải về được ngay."
                : "Pick any template to customize! Once created, you get a shareable link and downloadable heart QR code instantly."}
            </p>
            <div className="mt-3 flex flex-col gap-2">
              <Link
                href="/create/phong-bi-thu-tinh"
                onClick={() => setChatOpen(false)}
                className="rounded-xl bg-pink-50 px-3 py-2 text-xs font-semibold text-[#ff2e79] hover:bg-pink-100 transition"
              >
                → {locale === "vi" ? "Tạo phong bì thư tình ngay" : "Create love envelope"}
              </Link>
              <Link
                href="/gift/demo-phong-bi-thu-tinh"
                onClick={() => setChatOpen(false)}
                className="rounded-xl bg-zinc-50 px-3 py-2 text-xs font-medium text-zinc-700 hover:bg-zinc-100 transition"
              >
                → {locale === "vi" ? "Xem mẫu quà tương tác" : "View interactive demo"}
              </Link>
            </div>
          </div>
        )}

        <button
          type="button"
          onClick={() => setChatOpen((v) => !v)}
          className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-[#ff4d8d] to-[#ff2e79] text-white shadow-lg shadow-pink-300/60 hover:scale-105 transition cursor-pointer"
          aria-label="Hỗ trợ"
        >
          <MessageCircleHeart className="h-6 w-6" />
        </button>
      </div>
    </footer>
  );
}
