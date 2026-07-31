"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import { cn } from "@/lib/utils";

const faqs = [
  {
    question: "Which video formats are supported?",
    answer:
      "StreamBridge supports MP4, M3U8, HLS, DASH, MPD, and iframe embeds (YouTube, Vimeo, Dailymotion, and more).",
  },
  {
    question: "Do I need an account to stream?",
    answer:
      "No. StreamBridge is completely free and requires no login, signup, or account of any kind.",
  },
  {
    question: "Why isn't my video playing?",
    answer:
      "The video server must allow cross-origin requests (CORS). Private or restricted streams may not load. Try a public stream URL instead.",
  },
  {
    question: "Is there an API?",
    answer:
      "An open API is coming soon. Follow our GitHub for updates and early access announcements.",
  },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="py-24 sm:py-32 px-4">
      <div className="max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-3">
            <span className="gradient-text-cyan">Questions</span> Answered.
          </h2>
          <p className="text-foreground/50 text-sm sm:text-base">
            Everything you need to know.
          </p>
        </motion.div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
            >
              <div
                className={cn(
                  "rounded-2xl border transition-all duration-300 overflow-hidden",
                  "glass",
                  openIndex === i
                    ? "border-[#6366f1]/40 shadow-[0_0_30px_rgba(99,102,241,0.1)]"
                    : "border-white/10 hover:border-white/20"
                )}
              >
                <button
                  id={`faq-${i}`}
                  aria-expanded={openIndex === i}
                  onClick={() => setOpenIndex(openIndex === i ? null : i)}
                  className="w-full flex items-center justify-between gap-4 px-5 sm:px-6 py-4 sm:py-5 text-left"
                >
                  <span className="text-sm sm:text-base font-semibold text-foreground/90">
                    {faq.question}
                  </span>
                  <div
                    className={cn(
                      "shrink-0 w-7 h-7 rounded-xl flex items-center justify-center transition-all duration-300",
                      openIndex === i
                        ? "bg-gradient-to-br from-[#6366f1] to-[#8b5cf6] text-white rotate-0"
                        : "bg-white/10 text-foreground/60"
                    )}
                  >
                    {openIndex === i ? (
                      <Minus className="w-3.5 h-3.5" />
                    ) : (
                      <Plus className="w-3.5 h-3.5" />
                    )}
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {openIndex === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <div className="px-5 sm:px-6 pb-5 text-sm text-foreground/60 leading-relaxed border-t border-white/10 pt-4">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
