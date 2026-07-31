"use client";

import { motion } from "framer-motion";

export function AuroraBackground() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      {/* Base gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0a0a14] via-[#0d0d1f] to-[#0a0a14] dark:opacity-100 opacity-0 transition-opacity duration-500" />
      <div className="absolute inset-0 bg-gradient-to-br from-white via-slate-50 to-indigo-50/30 dark:opacity-0 opacity-100 transition-opacity duration-500" />

      {/* Aurora blobs - dark mode */}
      <div
        className="animate-blob absolute -top-64 -left-64 w-[600px] h-[600px] rounded-full opacity-20 dark:opacity-25"
        style={{
          background:
            "radial-gradient(ellipse, #6366f1 0%, transparent 70%)",
          filter: "blur(80px)",
        }}
      />
      <div
        className="animate-blob-2 absolute top-1/3 -right-64 w-[500px] h-[500px] rounded-full opacity-15 dark:opacity-20"
        style={{
          background:
            "radial-gradient(ellipse, #8b5cf6 0%, transparent 70%)",
          filter: "blur(80px)",
          animationDelay: "2s",
        }}
      />
      <div
        className="animate-blob-3 absolute -bottom-32 left-1/3 w-[450px] h-[450px] rounded-full opacity-10 dark:opacity-15"
        style={{
          background:
            "radial-gradient(ellipse, #ec4899 0%, transparent 70%)",
          filter: "blur(80px)",
          animationDelay: "4s",
        }}
      />
      <div
        className="animate-blob absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] rounded-full opacity-8 dark:opacity-10"
        style={{
          background:
            "radial-gradient(ellipse, #06b6d4 0%, transparent 70%)",
          filter: "blur(100px)",
          animationDelay: "1s",
        }}
      />

      {/* Light mode aurora blobs */}
      <div
        className="animate-blob absolute -top-32 -left-32 w-[500px] h-[500px] rounded-full dark:opacity-0 opacity-30"
        style={{
          background:
            "radial-gradient(ellipse, #c7d2fe 0%, transparent 70%)",
          filter: "blur(60px)",
        }}
      />
      <div
        className="animate-blob-2 absolute top-1/4 right-0 w-[400px] h-[400px] rounded-full dark:opacity-0 opacity-25"
        style={{
          background:
            "radial-gradient(ellipse, #ddd6fe 0%, transparent 70%)",
          filter: "blur(60px)",
          animationDelay: "3s",
        }}
      />
      <div
        className="animate-blob-3 absolute bottom-0 left-1/4 w-[350px] h-[350px] rounded-full dark:opacity-0 opacity-20"
        style={{
          background:
            "radial-gradient(ellipse, #fce7f3 0%, transparent 70%)",
          filter: "blur(60px)",
          animationDelay: "5s",
        }}
      />

      {/* Mesh noise overlay */}
      <div
        className="absolute inset-0 opacity-[0.015] dark:opacity-[0.03]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
          backgroundRepeat: "repeat",
          backgroundSize: "128px",
        }}
      />
    </div>
  );
}
