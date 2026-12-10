"use client";

import React, { useRef } from "react";
import { QRCodeCanvas } from "qrcode.react";
import { Download, Heart } from "lucide-react";

export function HeartQRCode({
  value,
  title = "LoveGift",
  size = 176,
}: {
  value: string;
  title?: string;
  size?: number;
}) {
  const wrapperRef = useRef<HTMLDivElement | null>(null);

  const handleDownload = () => {
    const qrCanvas = wrapperRef.current?.querySelector("canvas");
    if (!qrCanvas) return;

    const exportCanvas = document.createElement("canvas");
    const width = 460;
    const height = 520;
    exportCanvas.width = width;
    exportCanvas.height = height;
    const ctx = exportCanvas.getContext("2d");
    if (!ctx) return;

    // Soft pink background
    const grad = ctx.createLinearGradient(0, 0, width, height);
    grad.addColorStop(0, "#fff5f8");
    grad.addColorStop(1, "#ffe4ef");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);

    // Decorative heart silhouette behind QR card
    ctx.save();
    ctx.translate(width / 2, 235);
    ctx.scale(10.5, 10.5);
    ctx.fillStyle = "#ff2e79";
    ctx.globalAlpha = 0.12;
    ctx.beginPath();
    ctx.moveTo(0, 6);
    ctx.bezierCurveTo(0, -4, -18, -4, -18, 6);
    ctx.bezierCurveTo(-18, 16, 0, 22, 0, 27);
    ctx.bezierCurveTo(0, 22, 18, 16, 18, 6);
    ctx.bezierCurveTo(18, -4, 0, -4, 0, 6);
    ctx.fill();
    ctx.restore();

    // White QR card container
    const cardSize = 270;
    const cardX = (width - cardSize) / 2;
    const cardY = 95;
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.roundRect(cardX, cardY, cardSize, cardSize, 26);
    ctx.fill();
    ctx.lineWidth = 4;
    ctx.strokeStyle = "#fbcfe8";
    ctx.stroke();

    // Draw actual scannable QR code
    ctx.drawImage(qrCanvas, cardX + 25, cardY + 25, cardSize - 50, cardSize - 50);

    // Header text
    ctx.fillStyle = "#ff2e79";
    ctx.font = "bold 24px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("♥ " + title.slice(0, 28), width / 2, 56);

    // Footer instruction
    ctx.fillStyle = "#52525b";
    ctx.font = "500 16px sans-serif";
    ctx.fillText("Quét mã QR để mở món quà của bạn", width / 2, 425);
    ctx.fillStyle = "#ff2e79";
    ctx.font = "bold 14px sans-serif";
    ctx.fillText("LoveGift.vn", width / 2, 458);

    const url = exportCanvas.toDataURL("image/png");
    const a = document.createElement("a");
    a.href = url;
    a.download = `lovegift-qr.png`;
    a.click();
  };

  return (
    <div className="flex flex-col items-center gap-4">
      {/* Heart-framed QR container */}
      <div className="relative flex items-center justify-center p-6">
        {/* Decorative outer heart aura */}
        <svg
          viewBox="0 0 240 220"
          className="pointer-events-none absolute inset-0 h-full w-full text-pink-200/70 drop-shadow-sm"
          fill="currentColor"
        >
          <path d="M120 205C120 205 20 142 20 74C20 38 49 14 82 14C101 14 114 23 120 34C126 23 139 14 158 14C191 14 220 38 220 74C220 142 120 205 120 205Z" />
        </svg>

        <div
          ref={wrapperRef}
          className="relative z-10 rounded-2xl border-2 border-pink-300 bg-white p-3.5 shadow-lg shadow-pink-200/60"
        >
          <QRCodeCanvas
            value={value}
            size={size}
            fgColor="#831843"
            bgColor="#ffffff"
            level="M"
          />
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white shadow-sm ring-2 ring-pink-200">
              <Heart className="h-4 w-4 fill-[#ff2e79] text-[#ff2e79]" />
            </span>
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={handleDownload}
        className="inline-flex items-center gap-2 rounded-full border border-pink-200 bg-white px-4 py-2 text-xs font-semibold text-zinc-700 hover:border-[#ff2e79] hover:text-[#ff2e79] transition cursor-pointer"
      >
        <Download className="h-3.5 w-3.5" />
        <span>Tải ảnh mã QR trái tim</span>
      </button>
    </div>
  );
}
