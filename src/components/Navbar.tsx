"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Gift, LogOut, Menu, User, X } from "lucide-react";
import { useApp } from "./AppProvider";

export function BrandLogo() {
  return (
    <Link href="/" className="inline-flex items-center gap-1.5 select-none group">
      <span className="relative flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-[#ff4d8d] to-[#e11d64] text-white shadow-sm shadow-pink-200 group-hover:scale-105 transition-transform">
        <span className="text-sm font-black tracking-tight">♥</span>
      </span>
      <span
        className="text-2xl font-bold tracking-tight bg-gradient-to-r from-[#ff2e79] to-[#ff6b9d] bg-clip-text text-transparent"
        style={{ fontFamily: "var(--font-script-vn), cursive" }}
      >
        LoveGift
      </span>
    </Link>
  );
}

export function Navbar() {
  const { locale, setLocale, user, logout, openAuthModal } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { href: "/#san-pham", vi: "Sản phẩm", en: "Templates" },
    { href: "/#quy-trinh", vi: "Ý tưởng quà tặng", en: "How it works" },
    { href: "/#danh-gia", vi: "Đánh giá", en: "Reviews" },
    { href: "/#ve-chung-toi", vi: "Về chúng tôi", en: "About us" },
  ];

  return (
    <header className="sticky top-0 z-40 w-full border-b border-pink-100/70 bg-white/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <BrandLogo />

        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-zinc-600">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="hover:text-[#ff2e79] transition-colors"
            >
              {locale === "vi" ? item.vi : item.en}
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-2.5">
          {/* VI | EN switcher */}
          <div className="flex items-center rounded-full border border-pink-200 bg-white p-0.5 text-xs font-semibold">
            <button
              type="button"
              onClick={() => setLocale("vi")}
              className={`rounded-full px-2.5 py-1 transition cursor-pointer ${
                locale === "vi"
                  ? "bg-pink-50 text-[#ff2e79]"
                  : "text-zinc-400 hover:text-zinc-700"
              }`}
            >
              VI
            </button>
            <span className="text-pink-200">|</span>
            <button
              type="button"
              onClick={() => setLocale("en")}
              className={`rounded-full px-2.5 py-1 transition cursor-pointer ${
                locale === "en"
                  ? "bg-pink-50 text-[#ff2e79]"
                  : "text-zinc-400 hover:text-zinc-700"
              }`}
            >
              EN
            </button>
          </div>

          <Link
            href="/manage"
            className="inline-flex items-center gap-1.5 rounded-full border border-pink-200 bg-white px-4 py-1.5 text-sm font-medium text-zinc-700 hover:border-[#ff2e79] hover:text-[#ff2e79] transition"
          >
            <Gift className="h-4 w-4 text-[#ff2e79]" />
            <span>{locale === "vi" ? "Quản lý" : "Manage"}</span>
          </Link>

          {user ? (
            <div className="inline-flex items-center gap-2 rounded-full bg-pink-50 pl-3 pr-1.5 py-1 border border-pink-200">
              <User className="h-3.5 w-3.5 text-[#ff2e79]" />
              <span className="text-xs font-semibold text-zinc-800 max-w-[100px] truncate">
                {user.name}
              </span>
              <button
                type="button"
                onClick={logout}
                title={locale === "vi" ? "Đăng xuất" : "Sign out"}
                className="rounded-full p-1 text-zinc-400 hover:bg-white hover:text-[#ff2e79] transition cursor-pointer"
              >
                <LogOut className="h-3.5 w-3.5" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={openAuthModal}
              className="rounded-full bg-[#ff2e79] px-5 py-1.5 text-sm font-semibold text-white shadow-sm shadow-pink-200 hover:bg-[#e11d64] transition cursor-pointer"
            >
              {locale === "vi" ? "Đăng nhập" : "Sign in"}
            </button>
          )}
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="md:hidden rounded-xl p-2 text-zinc-600 hover:bg-pink-50"
          aria-label="Menu"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-pink-100 bg-white px-4 py-4 space-y-3">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="block py-1.5 text-sm font-medium text-zinc-700 hover:text-[#ff2e79]"
            >
              {locale === "vi" ? item.vi : item.en}
            </Link>
          ))}
          <div className="flex items-center justify-between pt-2 border-t border-pink-50">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setLocale(locale === "vi" ? "en" : "vi")}
                className="rounded-full border border-pink-200 px-3 py-1 text-xs font-semibold text-[#ff2e79]"
              >
                {locale === "vi" ? "VI → EN" : "EN → VI"}
              </button>
              <Link
                href="/manage"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center gap-1 rounded-full border border-pink-200 px-3 py-1 text-xs font-medium text-zinc-700"
              >
                <Gift className="h-3.5 w-3.5 text-[#ff2e79]" />
                {locale === "vi" ? "Quản lý" : "Manage"}
              </Link>
            </div>
            {user ? (
              <button
                type="button"
                onClick={logout}
                className="text-xs font-medium text-zinc-500 underline"
              >
                {locale === "vi" ? "Đăng xuất" : "Sign out"}
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  openAuthModal();
                }}
                className="rounded-full bg-[#ff2e79] px-4 py-1.5 text-xs font-semibold text-white"
              >
                {locale === "vi" ? "Đăng nhập" : "Sign in"}
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
