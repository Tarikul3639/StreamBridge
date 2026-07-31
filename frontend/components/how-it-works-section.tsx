"use client";

import { motion } from "framer-motion";
import { Link2, Cpu, Play } from "lucide-react";
import { cn } from "@/lib/utils";

const steps = [
  {
    step: "01",
    icon: Link2,
    title: "Paste Link",
    description: "Drop any video URL into the input — no signup required.",
    gradient: "from-[#6366f1] to-[#8b5cf6]",
    lineGradient: "from-[#6366f1] to-[#8b5cf6]",
  },
  {
    step: "02",
    icon: Cpu,
    title: "Auto-Detect",
    description: "StreamBridge identifies the format and loads the right player.",
    gradient: "from-[#8b5cf6] to-[#ec4899]",
    lineGradient: "from-[#8b5cf6] to-[#ec4899]",
  },
  {
    step: "03",
    icon: Play,
    title: "Watch Instantly",
    description: "Sit back. Your stream starts in milliseconds.",
    gradient: "from-[#ec4899] to-[#f97316]",
    lineGradient: "from-[#ec4899] to-[#f97316]",
  },
];

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="py-24 sm:py-32 px-4">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 sm:mb-20"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight">
            Three steps.{" "}
            <span className="gradient-text-warm">That&apos;s it.</span>
          </h2>
        </motion.div>

        <div className="relative">
          {/* Connection line (desktop) */}
          <div className="absolute top-12 left-[calc(16.67%+2rem)] right-[calc(16.67%+2rem)] hidden md:block">
            <div className="h-px bg-gradient-to-r from-[#6366f1] via-[#8b5cf6] to-[#ec4899] opacity-30" />
            {/* Animated pulse */}
            <motion.div
              className="h-px mt-[-1px] bg-gradient-to-r from-[#6366f1] via-[#8b5cf6] to-[#ec4899]"
              initial={{ scaleX: 0, opacity: 0 }}
              whileInView={{ scaleX: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
              style={{ transformOrigin: "left" }}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-12">
            {steps.map((step, i) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={step.step}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.6,
                    delay: i * 0.15,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="flex flex-col items-center text-center"
                >
                  {/* Step icon */}
                  <div className="relative mb-6">
                    <div
                      className={cn(
                        "w-20 h-20 rounded-3xl flex items-center justify-center",
                        "bg-gradient-to-br",
                        step.gradient,
                        "shadow-2xl"
                      )}
                      style={{
                        boxShadow: `0 20px 60px rgba(99,102,241,0.25)`,
                      }}
                    >
                      <Icon
                        className="w-8 h-8 text-white"
                        strokeWidth={1.75}
                      />
                    </div>
                    {/* Step number */}
                    <div
                      className={cn(
                        "absolute -top-2 -right-2 w-6 h-6 rounded-full flex items-center justify-center",
                        "text-[10px] font-black text-white",
                        "bg-gradient-to-br",
                        step.gradient,
                        "border-2 border-background"
                      )}
                    >
                      {i + 1}
                    </div>
                    {/* Glow */}
                    <div
                      className={cn(
                        "absolute inset-0 rounded-3xl opacity-40 blur-xl -z-10",
                        "bg-gradient-to-br",
                        step.gradient
                      )}
                    />
                  </div>

                  <h3 className="text-lg sm:text-xl font-bold mb-2 tracking-tight">
                    {step.title}
                  </h3>
                  <p className="text-sm sm:text-base text-foreground/55 leading-relaxed max-w-[220px]">
                    {step.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
