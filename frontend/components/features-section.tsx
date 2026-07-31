"use client";

import { motion } from "framer-motion";
import { Globe2, Zap, Waves, Monitor } from "lucide-react";
import { cn } from "@/lib/utils";

const features = [
  {
    icon: Globe2,
    title: "Universal Player",
    description: "MP4, HLS, DASH, MPD, M3U8, and iframe — all in one.",
    gradient: "from-[#6366f1] to-[#8b5cf6]",
    glow: "rgba(99,102,241,0.25)",
  },
  {
    icon: Zap,
    title: "Instant Detection",
    description: "Auto-detects the format from your URL. Zero configuration.",
    gradient: "from-[#8b5cf6] to-[#ec4899]",
    glow: "rgba(139,92,246,0.25)",
  },
  {
    icon: Waves,
    title: "Adaptive Streaming",
    description: "HLS & DASH with automatic quality switching.",
    gradient: "from-[#06b6d4] to-[#6366f1]",
    glow: "rgba(6,182,212,0.25)",
  },
  {
    icon: Monitor,
    title: "Any Device",
    description: "Mobile-first design. Flawless on every screen size.",
    gradient: "from-[#f97316] to-[#ec4899]",
    glow: "rgba(249,115,22,0.25)",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
};

export function FeaturesSection() {
  return (
    <section id="features" className="py-24 sm:py-32 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold text-[#6366f1] bg-[#6366f1]/10 border border-[#6366f1]/20 mb-4">
            <Zap className="w-3 h-3 fill-[#6366f1]" />
            Features
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight">
            Everything you need.{" "}
            <span className="gradient-text">Nothing you don&apos;t.</span>
          </h2>
        </motion.div>

        {/* Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6"
        >
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                variants={itemVariants}
                whileHover={{ y: -6, scale: 1.02 }}
                transition={{ duration: 0.2 }}
                className={cn(
                  "group relative p-6 rounded-2xl",
                  "glass border border-white/15 dark:border-white/8",
                  "hover:border-white/30 dark:hover:border-white/20",
                  "transition-all duration-300 cursor-default",
                  "gradient-border"
                )}
                style={{
                  boxShadow: "none",
                  transition:
                    "all 0.3s cubic-bezier(0.22, 1, 0.36, 1)",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLDivElement).style.boxShadow = `0 20px 60px ${feature.glow}`;
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLDivElement).style.boxShadow = "none";
                }}
              >
                {/* Background glow */}
                <div
                  className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{
                    background: `radial-gradient(circle at top left, ${feature.glow} 0%, transparent 60%)`,
                  }}
                />

                {/* Icon */}
                <div
                  className={cn(
                    "relative w-12 h-12 rounded-2xl flex items-center justify-center mb-5",
                    `bg-gradient-to-br ${feature.gradient}`,
                    "shadow-lg group-hover:scale-110 transition-transform duration-300"
                  )}
                >
                  <Icon className="w-5.5 h-5.5 text-white" strokeWidth={1.75} />
                </div>

                <h3 className="text-base font-semibold mb-2 text-foreground">
                  {feature.title}
                </h3>
                <p className="text-sm text-foreground/60 leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
