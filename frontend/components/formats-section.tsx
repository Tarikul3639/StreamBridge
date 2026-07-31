"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const formats = [
  {
    label: "MP4",
    desc: "Native video",
    gradient: "from-[#6366f1] to-[#8b5cf6]",
    bg: "rgba(99,102,241,0.1)",
    border: "rgba(99,102,241,0.3)",
  },
  {
    label: "M3U8",
    desc: "HLS playlist",
    gradient: "from-[#8b5cf6] to-[#ec4899]",
    bg: "rgba(139,92,246,0.1)",
    border: "rgba(139,92,246,0.3)",
  },
  {
    label: "HLS",
    desc: "Live streaming",
    gradient: "from-[#ec4899] to-[#f97316]",
    bg: "rgba(236,72,153,0.1)",
    border: "rgba(236,72,153,0.3)",
  },
  {
    label: "MPD",
    desc: "DASH manifest",
    gradient: "from-[#06b6d4] to-[#6366f1]",
    bg: "rgba(6,182,212,0.1)",
    border: "rgba(6,182,212,0.3)",
  },
  {
    label: "DASH",
    desc: "Adaptive stream",
    gradient: "from-[#10b981] to-[#06b6d4]",
    bg: "rgba(16,185,129,0.1)",
    border: "rgba(16,185,129,0.3)",
  },
  {
    label: "iframe",
    desc: "YouTube, Vimeo +",
    gradient: "from-[#f97316] to-[#ec4899]",
    bg: "rgba(249,115,22,0.1)",
    border: "rgba(249,115,22,0.3)",
  },
];

export function FormatsSection() {
  return (
    <section id="formats" className="py-20 sm:py-28 px-4">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight mb-3">
            Supported{" "}
            <span className="gradient-text">Formats</span>
          </h2>
          <p className="text-foreground/50 text-sm sm:text-base max-w-md mx-auto">
            Works with every major streaming protocol and format.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-wrap items-center justify-center gap-3 sm:gap-4"
        >
          {formats.map((format, i) => (
            <motion.div
              key={format.label}
              initial={{ opacity: 0, scale: 0.8, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.4,
                delay: i * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ y: -4, scale: 1.05 }}
              className="group flex items-center gap-3 px-5 py-3.5 rounded-2xl border transition-all duration-300 cursor-default"
              style={{
                background: format.bg,
                borderColor: format.border,
              }}
            >
              {/* Gradient dot */}
              <div
                className={cn(
                  "w-2.5 h-2.5 rounded-full bg-gradient-to-br shrink-0 group-hover:scale-125 transition-transform duration-300",
                  format.gradient
                )}
              />
              <div>
                <div
                  className={cn(
                    "text-sm font-bold bg-gradient-to-r bg-clip-text text-transparent",
                    format.gradient
                  )}
                >
                  {format.label}
                </div>
                <div className="text-[11px] text-foreground/50 font-medium leading-none mt-0.5">
                  {format.desc}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
