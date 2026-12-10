"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import { Music, Volume2, VolumeX } from "lucide-react";
import { MusicTrack } from "@/lib/types";

const TRACK_LABELS: Record<MusicTrack, string> = {
  "romantic-piano": "Piano lãng mạn",
  "music-box": "Hộp nhạc ngọt ngào",
  "christmas-bell": "Chuông Giáng sinh",
  "gentle-lullaby": "Giai điệu dịu êm",
  none: "Tắt nhạc",
};

// Frequencies in Hz for gentle procedural melodies
const MELODIES: Record<Exclude<MusicTrack, "none">, { notes: number[]; tempoMs: number; wave: OscillatorType }> = {
  "romantic-piano": {
    notes: [261.63, 329.63, 392.0, 523.25, 493.88, 392.0, 329.63, 293.66, 349.23, 440.0, 523.25, 440.0],
    tempoMs: 520,
    wave: "triangle",
  },
  "music-box": {
    notes: [523.25, 659.25, 783.99, 659.25, 587.33, 698.46, 880.0, 698.46, 523.25, 783.99, 659.25, 523.25],
    tempoMs: 420,
    wave: "sine",
  },
  "christmas-bell": {
    notes: [659.25, 659.25, 659.25, 0, 659.25, 659.25, 659.25, 0, 659.25, 783.99, 523.25, 587.33, 659.25],
    tempoMs: 380,
    wave: "sine",
  },
  "gentle-lullaby": {
    notes: [392.0, 440.0, 523.25, 493.88, 392.0, 329.63, 349.23, 392.0, 440.0, 392.0, 329.63, 261.63],
    tempoMs: 600,
    wave: "sine",
  },
};

export function MusicPlayer({
  track,
  customAudioUrl,
  darkMode = false,
}: {
  track: MusicTrack;
  customAudioUrl?: string;
  darkMode?: boolean;
}) {
  const [playing, setPlaying] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const stepRef = useRef(0);
  const htmlAudioRef = useRef<HTMLAudioElement | null>(null);

  const stopAll = useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (htmlAudioRef.current) {
      htmlAudioRef.current.pause();
    }
    setPlaying(false);
  }, []);

  const playNote = useCallback(
    (freq: number, wave: OscillatorType) => {
      if (!freq || typeof window === "undefined") return;
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return;

      if (!audioCtxRef.current) {
        audioCtxRef.current = new AudioCtx();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === "suspended") {
        ctx.resume().catch(() => {});
      }

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = wave;
      osc.frequency.setValueAtTime(freq, ctx.currentTime);

      gain.gain.setValueAtTime(0.001, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.075, ctx.currentTime + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0008, ctx.currentTime + 0.85);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.9);
    },
    []
  );

  const startPlaying = useCallback(() => {
    if (track === "none" && !customAudioUrl) return;
    stopAll();

    if (customAudioUrl && customAudioUrl.trim()) {
      const audio = new Audio(customAudioUrl.trim());
      audio.loop = true;
      audio.volume = 0.5;
      htmlAudioRef.current = audio;
      audio
        .play()
        .then(() => setPlaying(true))
        .catch(() => {
          // Fallback to built-in synth if custom audio fails
          if (track !== "none") {
            const cfg = MELODIES[track];
            setPlaying(true);
            playNote(cfg.notes[0], cfg.wave);
            timerRef.current = setInterval(() => {
              stepRef.current = (stepRef.current + 1) % cfg.notes.length;
              playNote(cfg.notes[stepRef.current], cfg.wave);
            }, cfg.tempoMs);
          }
        });
      return;
    }

    if (track !== "none") {
      const cfg = MELODIES[track];
      setPlaying(true);
      stepRef.current = 0;
      playNote(cfg.notes[0], cfg.wave);
      timerRef.current = setInterval(() => {
        stepRef.current = (stepRef.current + 1) % cfg.notes.length;
        playNote(cfg.notes[stepRef.current], cfg.wave);
      }, cfg.tempoMs);
    }
  }, [track, customAudioUrl, playNote, stopAll]);

  useEffect(() => {
    const handleAutoStart = () => {
      if (!playing && (track !== "none" || customAudioUrl)) {
        startPlaying();
      }
    };
    window.addEventListener("lovegift:play-music", handleAutoStart);
    return () => {
      window.removeEventListener("lovegift:play-music", handleAutoStart);
    };
  }, [playing, track, customAudioUrl, startPlaying]);

  useEffect(() => {
    return () => {
      stopAll();
      if (audioCtxRef.current) {
        audioCtxRef.current.close().catch(() => {});
        audioCtxRef.current = null;
      }
    };
  }, [stopAll]);

  if (track === "none" && !customAudioUrl) return null;

  return (
    <button
      type="button"
      onClick={() => (playing ? stopAll() : startPlaying())}
      className={`inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-xs font-semibold shadow-md backdrop-blur-md transition cursor-pointer ${
        darkMode
          ? "bg-white/15 text-white border border-white/25 hover:bg-white/25"
          : "bg-white/90 text-zinc-800 border border-pink-200 hover:border-[#ff2e79]"
      }`}
    >
      <span
        className={`flex h-6 w-6 items-center justify-center rounded-full bg-[#ff2e79] text-white ${
          playing ? "animate-spin-slow" : ""
        }`}
      >
        <Music className="h-3.5 w-3.5" />
      </span>
      <span className="hidden sm:inline">{TRACK_LABELS[track]}</span>
      {playing ? (
        <Volume2 className="h-3.5 w-3.5 text-[#ff2e79]" />
      ) : (
        <VolumeX className="h-3.5 w-3.5 opacity-60" />
      )}
    </button>
  );
}
