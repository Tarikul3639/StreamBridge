"use client";

import { motion } from "framer-motion";
import { ArrowRight, Zap } from "lucide-react";
import Link from "next/link";

export function CtaSection() {
  return (
    <section id="cta" className="py-24 sm:py-32 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="relative rounded-3xl overflow-hidden"
        >
          {/* Background gradient */}
          <div className="absolute inset-0 bg-gradient-to-br from-[#6366f1] via-[#8b5cf6] to-[#ec4899]" />
          <div className="absolute inset-0 bg-gradient-to-br from-black/20 to-transparent" />

          {/* Floating blobs */}
          <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-white/10 blur-3xl animate-blob" />
          <div className="absolute -bottom-20 -left-20 w-64 h-64 rounded-full bg-white/10 blur-3xl animate-blob-2" />

          {/* Noise texture */}
          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
              backgroundSize: "128px",
            }}
          />

          {/* Content */}
          <div className="relative z-10 flex flex-col items-center text-center gap-6 py-16 sm:py-20 px-6 sm:px-12">
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/20 border border-white/30 text-white/90 text-xs font-semibold">
              <Zap className="w-3 h-3 fill-white" />
              Zero Setup Required
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight max-w-2xl">
              Start streaming in{" "}
              <span className="text-white/90 underline decoration-white/30 decoration-wavy underline-offset-4">
                seconds.
              </span>
            </h2>

            <p className="text-white/70 text-sm sm:text-lg max-w-md">
              No account. No download. No waiting. Just paste and play.
            </p>

            <Link
              href="#hero"
              className="group flex items-center gap-2.5 px-7 py-3.5 rounded-2xl text-sm sm:text-base font-bold text-[#6366f1] bg-white hover:bg-white/95 transition-all duration-300 shadow-xl hover:shadow-2xl hover:-translate-y-1"
            >
              <Zap className="w-4 h-4 fill-[#6366f1]" />
              Play a Video Now
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
