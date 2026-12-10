"use client";

import React, { useEffect, useRef } from "react";
import { GiftEffect } from "@/lib/types";

interface Particle {
  x: number;
  y: number;
  size: number;
  speedY: number;
  speedX: number;
  opacity: number;
  rotation: number;
  rotSpeed: number;
  swayPhase: number;
  color: string;
}

const HEART_COLORS = ["#ff2e79", "#ff6b9d", "#fb7185", "#f472b6", "#fda4af"];
const PETAL_COLORS = ["#fb7185", "#fda4af", "#f472b6", "#fecdd3", "#f9a8d4"];
const SPARKLE_COLORS = ["#fde047", "#f472b6", "#fb7185", "#ffffff", "#fcd34d"];

export function ParticleCanvas({
  effect,
  density = 36,
}: {
  effect: GiftEffect;
  density?: number;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId = 0;
    let width = 0;
    let height = 0;

    const resize = () => {
      const parent = canvas.parentElement;
      const w = parent ? parent.clientWidth : window.innerWidth;
      const h = parent ? parent.clientHeight : window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = w;
      height = h;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const ro = new ResizeObserver(resize);
    if (canvas.parentElement) ro.observe(canvas.parentElement);

    const pickColor = () => {
      if (effect === "hearts") {
        return HEART_COLORS[Math.floor(Math.random() * HEART_COLORS.length)];
      }
      if (effect === "petals") {
        return PETAL_COLORS[Math.floor(Math.random() * PETAL_COLORS.length)];
      }
      if (effect === "sparkles") {
        return SPARKLE_COLORS[Math.floor(Math.random() * SPARKLE_COLORS.length)];
      }
      return "#ffffff";
    };

    const createParticle = (startRandomY: boolean): Particle => {
      const isRising = effect === "hearts";
      return {
        x: Math.random() * (width || 400),
        y: startRandomY
          ? Math.random() * (height || 600)
          : isRising
          ? (height || 600) + 20
          : -20,
        size:
          effect === "snow"
            ? 2.5 + Math.random() * 4.5
            : effect === "sparkles"
            ? 4 + Math.random() * 6
            : 8 + Math.random() * 10,
        speedY:
          isRising
            ? -(0.45 + Math.random() * 0.9)
            : 0.55 + Math.random() * 1.1,
        speedX: (Math.random() - 0.5) * 0.5,
        opacity: 0.4 + Math.random() * 0.55,
        rotation: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.03,
        swayPhase: Math.random() * Math.PI * 2,
        color: pickColor(),
      };
    };

    const particles: Particle[] = Array.from({ length: density }, () =>
      createParticle(true)
    );

    const drawHeart = (size: number) => {
      const s = size * 0.55;
      ctx.beginPath();
      ctx.moveTo(0, s * 0.35);
      ctx.bezierCurveTo(0, -s * 0.3, -s, -s * 0.3, -s, s * 0.25);
      ctx.bezierCurveTo(-s, s * 0.8, 0, s * 1.1, 0, s * 1.35);
      ctx.bezierCurveTo(0, s * 1.1, s, s * 0.8, s, s * 0.25);
      ctx.bezierCurveTo(s, -s * 0.3, 0, -s * 0.3, 0, s * 0.35);
      ctx.closePath();
      ctx.fill();
    };

    const drawPetal = (size: number) => {
      ctx.beginPath();
      ctx.ellipse(0, 0, size * 0.42, size * 0.72, 0.35, 0, Math.PI * 2);
      ctx.fill();
    };

    const drawSparkle = (size: number) => {
      const spikes = 4;
      const outer = size;
      const inner = size * 0.28;
      ctx.beginPath();
      for (let i = 0; i < spikes * 2; i++) {
        const r = i % 2 === 0 ? outer : inner;
        const angle = (i * Math.PI) / spikes;
        const px = Math.cos(angle) * r;
        const py = Math.sin(angle) * r;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fill();
    };

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.swayPhase += 0.025;
        p.x += p.speedX + Math.sin(p.swayPhase) * 0.35;
        p.y += p.speedY;
        p.rotation += p.rotSpeed;

        if (effect === "hearts" && p.y < -30) {
          particles[i] = createParticle(false);
          continue;
        }
        if (effect !== "hearts" && p.y > height + 30) {
          particles[i] = createParticle(false);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = p.opacity;
        ctx.fillStyle = p.color;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);

        if (effect === "hearts") {
          drawHeart(p.size);
        } else if (effect === "petals") {
          drawPetal(p.size);
        } else if (effect === "sparkles") {
          drawSparkle(p.size);
        } else {
          ctx.beginPath();
          ctx.arc(0, 0, p.size, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
      ro.disconnect();
    };
  }, [effect, density]);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 h-full w-full z-10"
    />
  );
}
