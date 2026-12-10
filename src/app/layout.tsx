import type { Metadata } from "next";
import { Be_Vietnam_Pro, Dancing_Script } from "next/font/google";
import "./globals.css";
import { AppProvider } from "@/components/AppProvider";

const beVietnamPro = Be_Vietnam_Pro({
  variable: "--font-sans-vn",
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700", "800"],
});

const dancingScript = Dancing_Script({
  variable: "--font-script-vn",
  subsets: ["latin", "vietnamese"],
  weight: ["500", "600", "700"],
});

export const metadata: Metadata = {
  title: "LoveGift — Tạo website quà tặng số & thiệp điện tử từ trái tim",
  description:
    "Không chỉ là món quà, mà là một phần trái tim bạn gửi đi. Tạo thiệp điện tử, phong bì thư tình, hiệu ứng tim bay, tuyết rơi, nhạc nền và mã QR chỉ trong 3 bước.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="vi"
      className={`${beVietnamPro.variable} ${dancingScript.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#fff9fb] text-zinc-900">
        <AppProvider>{children}</AppProvider>
      </body>
    </html>
  );
}
