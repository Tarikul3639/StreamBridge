"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import { UrlInput } from "@/components/url-input";
import { VideoPlayer } from "@/components/video-player";
import { useState } from "react";
import { Sparkles } from "lucide-react";

export function HeroSection() {
  const [activeUrl, setActiveUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const playerRef = useRef<HTMLDivElement>(null);

  const handlePlay = (url: string) => {
    setIsLoading(true);
    setActiveUrl(url);
    // Scroll to player smoothly
    setTimeout(() => {
      playerRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
      setIsLoading(false);
    }, 300);
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-start pt-28 sm:pt-36 pb-16 px-4"
    >
      {/* Hero Content */}
      <div className="w-full max-w-5xl mx-auto text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-white/20 dark:border-white/10 mb-8 sm:mb-10"
        >
          <Sparkles className="w-3.5 h-3.5 text-[#8b5cf6]" />
          <span className="text-xs sm:text-sm font-medium text-foreground/70">
            Universal Video Player — No Login Required
          </span>
          <div className="w-1.5 h-1.5 rounded-full bg-[#10b981] animate-pulse" />
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-[1.05] mb-5 sm:mb-6"
        >
          Play Any Video
          <br />
          <span className="gradient-text">From Any Link.</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-base sm:text-lg md:text-xl text-foreground/50 font-medium max-w-lg mx-auto mb-10 sm:mb-12"
        >
          Paste a supported video URL and start streaming instantly.
        </motion.p>

        {/* URL Input */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25 }}
        >
          <UrlInput onPlay={handlePlay} isLoading={isLoading} />
        </motion.div>
      </div>

      {/* Player Section */}
      <div ref={playerRef} className="w-full max-w-5xl mx-auto mt-12 sm:mt-16">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Player label */}
          {activeUrl && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-center gap-2 mb-3 px-1"
            >
              <div className="w-1.5 h-1.5 rounded-full bg-[#10b981] animate-pulse" />
              <span className="text-xs font-medium text-foreground/40 truncate max-w-md">
                {activeUrl}
              </span>
            </motion.div>
          )}

          <VideoPlayer url={activeUrl} className="shadow-2xl shadow-black/30" />

          {/* Player glow overlay */}
          {activeUrl && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="absolute inset-0 pointer-events-none -z-10"
              style={{
                background:
                  "radial-gradient(ellipse at center, rgba(99,102,241,0.15) 0%, transparent 70%)",
                filter: "blur(40px)",
              }}
            />
          )}
        </motion.div>
      </div>
    </section>
  );
}
