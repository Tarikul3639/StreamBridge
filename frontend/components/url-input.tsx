"use client";

import { useState, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Zap, Link2, X, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { detectVideoType } from "@/lib/detect-video-type";

const FORMAT_CHIPS = [
  { label: "MP4", color: "from-[#6366f1] to-[#8b5cf6]" },
  { label: "M3U8", color: "from-[#8b5cf6] to-[#ec4899]" },
  { label: "HLS", color: "from-[#ec4899] to-[#f97316]" },
  { label: "MPD", color: "from-[#06b6d4] to-[#6366f1]" },
  { label: "DASH", color: "from-[#10b981] to-[#06b6d4]" },
  { label: "iframe", color: "from-[#f97316] to-[#ec4899]" },
];

interface UrlInputProps {
  onPlay: (url: string) => void;
  isLoading?: boolean;
}

export function UrlInput({ onPlay, isLoading }: UrlInputProps) {
  const [url, setUrl] = useState("");
  const [error, setError] = useState("");
  const [focused, setFocused] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = useCallback(() => {
    const trimmed = url.trim();
    if (!trimmed) {
      setError("Please enter a video URL");
      inputRef.current?.focus();
      return;
    }
    if (!trimmed.startsWith("http://") && !trimmed.startsWith("https://")) {
      setError("URL must start with http:// or https://");
      return;
    }
    setError("");
    onPlay(trimmed);
  }, [url, onPlay]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") handleSubmit();
  };

  const handleClear = () => {
    setUrl("");
    setError("");
    inputRef.current?.focus();
  };

  const handleChipClick = (format: string) => {
    const examples: Record<string, string> = {
      MP4: "https://vjs.zencdn.net/v/oceans.mp4",
      M3U8: "https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8",
      HLS: "https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8",
      MPD: "https://dash.akamaized.net/akamai/bbb_30fps/bbb_30fps.mpd",
      DASH: "https://dash.akamaized.net/akamai/bbb_30fps/bbb_30fps.mpd",
      iframe:
        "https://www.youtube.com/embed/dQw4w9WgXcQ",
    };
    setUrl(examples[format] || "");
    setError("");
  };

  return (
    <div className="w-full max-w-3xl mx-auto">
      {/* URL Input Box */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className={cn(
          "relative group rounded-2xl transition-all duration-300",
          "glass border border-white/20 dark:border-white/10",
          focused
            ? "border-[#6366f1]/60 shadow-[0_0_0_2px_rgba(99,102,241,0.25),0_0_40px_rgba(99,102,241,0.15)]"
            : "hover:border-white/30 hover:shadow-[0_8px_40px_rgba(99,102,241,0.1)]"
        )}
      >
        <div className="flex items-center gap-3 px-4 sm:px-5 py-4">
          {/* Icon */}
          <div className="shrink-0">
            <Link2
              className={cn(
                "w-5 h-5 transition-colors duration-300",
                focused ? "text-[#6366f1]" : "text-foreground/40"
              )}
            />
          </div>

          {/* Input */}
          <input
            ref={inputRef}
            id="video-url-input"
            type="url"
            value={url}
            onChange={(e) => {
              setUrl(e.target.value);
              if (error) setError("");
            }}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            onKeyDown={handleKeyDown}
            placeholder="Paste video URL..."
            autoComplete="off"
            spellCheck={false}
            className={cn(
              "flex-1 bg-transparent text-base sm:text-lg font-medium outline-none",
              "placeholder:text-foreground/30 text-foreground",
              "min-w-0"
            )}
          />

          {/* Clear button */}
          <AnimatePresence>
            {url && (
              <motion.button
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.15 }}
                onClick={handleClear}
                aria-label="Clear URL"
                className="shrink-0 w-7 h-7 rounded-lg flex items-center justify-center text-foreground/40 hover:text-foreground hover:bg-white/10 transition-all"
              >
                <X className="w-3.5 h-3.5" />
              </motion.button>
            )}
          </AnimatePresence>

          {/* Play Button */}
          <motion.button
            id="play-video-btn"
            onClick={handleSubmit}
            disabled={isLoading}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className={cn(
              "shrink-0 flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white",
              "bg-gradient-to-r from-[#6366f1] to-[#8b5cf6]",
              "hover:from-[#4f52e0] hover:to-[#7c4fe0]",
              "shadow-lg shadow-indigo-500/30 hover:shadow-indigo-500/50",
              "transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed",
              "whitespace-nowrap"
            )}
          >
            {isLoading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <>
                <Zap className="w-3.5 h-3.5 fill-white hidden sm:block" />
                <span>Play</span>
                <ArrowRight className="w-3.5 h-3.5 hidden sm:block" />
              </>
            )}
          </motion.button>
        </div>
      </motion.div>

      {/* Error Message */}
      <AnimatePresence>
        {error && (
          <motion.p
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            className="mt-2 px-1 text-sm text-red-400 flex items-center gap-1.5"
          >
            <X className="w-3.5 h-3.5" />
            {error}
          </motion.p>
        )}
      </AnimatePresence>

      {/* Format Chips */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.5 }}
        className="mt-5 flex flex-wrap items-center justify-center gap-2"
      >
        <span className="text-xs text-foreground/40 font-medium tracking-wide uppercase mr-1">
          Try
        </span>
        {FORMAT_CHIPS.map((chip, i) => (
          <motion.button
            key={chip.label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 + i * 0.07 }}
            whileHover={{ scale: 1.08, y: -2 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => handleChipClick(chip.label)}
            className={cn(
              "px-3 py-1.5 rounded-full text-xs font-semibold text-white",
              `bg-gradient-to-r ${chip.color}`,
              "shadow-sm hover:shadow-md transition-all duration-200",
              "border border-white/20"
            )}
          >
            {chip.label}
          </motion.button>
        ))}
      </motion.div>
    </div>
  );
}
