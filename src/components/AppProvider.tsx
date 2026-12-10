"use client";

import React, {
  createContext,
  useContext,
  useState,
  useCallback,
  useSyncExternalStore,
} from "react";
import { Locale, MockUser } from "@/lib/types";
import { loadUser, saveUser } from "@/lib/storage";
import { Heart, X } from "lucide-react";

interface AppContextValue {
  locale: Locale;
  setLocale: (loc: Locale) => void;
  user: MockUser | null;
  login: (user: MockUser) => void;
  logout: () => void;
  openAuthModal: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);

const userListeners = new Set<() => void>();
let cachedUserRaw: string | null | undefined;
let cachedUserObj: MockUser | null = null;

function subscribeUser(listener: () => void) {
  userListeners.add(listener);
  return () => userListeners.delete(listener);
}

function getUserSnapshot(): MockUser | null {
  if (typeof window === "undefined") return null;
  const raw = window.localStorage.getItem("lovegift_user_v1");
  if (raw !== cachedUserRaw) {
    cachedUserRaw = raw;
    cachedUserObj = loadUser();
  }
  return cachedUserObj;
}

function getUserServerSnapshot(): MockUser | null {
  return null;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside AppProvider");
  return ctx;
}

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocale] = useState<Locale>("vi");
  const user = useSyncExternalStore(
    subscribeUser,
    getUserSnapshot,
    getUserServerSnapshot
  );
  const [authOpen, setAuthOpen] = useState(false);
  const [nameInput, setNameInput] = useState("");
  const [emailInput, setEmailInput] = useState("");

  const login = useCallback((u: MockUser) => {
    saveUser(u);
    cachedUserRaw = undefined;
    userListeners.forEach((fn) => fn());
    setAuthOpen(false);
  }, []);

  const logout = useCallback(() => {
    saveUser(null);
    cachedUserRaw = undefined;
    userListeners.forEach((fn) => fn());
  }, []);

  const openAuthModal = useCallback(() => {
    setAuthOpen(true);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = nameInput.trim() || "Bạn thân mến";
    const cleanEmail = emailInput.trim() || "guest@lovegift.vn";
    login({ name: cleanName, email: cleanEmail });
    setNameInput("");
    setEmailInput("");
  };

  return (
    <AppContext.Provider
      value={{ locale, setLocale, user, login, logout, openAuthModal }}
    >
      {children}

      {authOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-xs p-4">
          <div className="relative w-full max-w-md rounded-3xl bg-white p-7 shadow-2xl border border-pink-100">
            <button
              type="button"
              onClick={() => setAuthOpen(false)}
              className="absolute right-4 top-4 rounded-full p-2 text-zinc-400 hover:bg-pink-50 hover:text-pink-600 transition"
              aria-label="Đóng"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="mb-5 flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-pink-100 text-[#ff2e79]">
                <Heart className="h-5 w-5 fill-current" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-zinc-900">
                  {locale === "vi" ? "Đăng nhập LoveGift" : "Sign in to LoveGift"}
                </h3>
                <p className="text-xs text-zinc-500">
                  {locale === "vi"
                    ? "Lưu quà tặng và gửi đánh giá của bạn"
                    : "Save your gifts and share reviews"}
                </p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="mb-1.5 block text-sm font-medium text-zinc-700">
                  {locale === "vi" ? "Tên hiển thị" : "Display name"}
                </label>
                <input
                  type="text"
                  required
                  value={nameInput}
                  onChange={(e) => setNameInput(e.target.value)}
                  placeholder={locale === "vi" ? "VD: Minh Anh" : "e.g. Alex"}
                  className="w-full rounded-xl border border-pink-200 px-3.5 py-2.5 text-sm outline-none focus:border-[#ff2e79] focus:ring-2 focus:ring-pink-100"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-zinc-700">
                  Email
                </label>
                <input
                  type="email"
                  required
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-pink-200 px-3.5 py-2.5 text-sm outline-none focus:border-[#ff2e79] focus:ring-2 focus:ring-pink-100"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-full bg-[#ff2e79] py-2.5 text-sm font-semibold text-white shadow-md shadow-pink-200 hover:bg-[#e11d64] transition cursor-pointer"
              >
                {locale === "vi" ? "Tiếp tục ngay" : "Continue"}
              </button>
            </form>
          </div>
        </div>
      )}
    </AppContext.Provider>
  );
}
