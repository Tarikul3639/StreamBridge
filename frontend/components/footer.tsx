"use client";

import Link from "next/link";
import { Zap, Code2 } from "lucide-react";
import { motion } from "framer-motion";

export function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="py-10 sm:py-12 px-4 border-t border-white/10"
    >
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="relative">
            <div className="w-7 h-7 rounded-xl bg-gradient-to-br from-[#6366f1] to-[#8b5cf6] flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
              <Zap className="w-3.5 h-3.5 text-white fill-white" />
            </div>
            <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-[#6366f1] to-[#8b5cf6] blur-sm opacity-40 group-hover:opacity-70 transition-opacity" />
          </div>
          <span className="text-sm font-bold gradient-text">StreamBridge</span>
        </Link>

        {/* Links */}
        <nav className="flex items-center gap-1">
          {[
          { label: "GitHub", href: "https://github.com/streambridge", icon: Code2, external: true },
            { label: "API", href: "#api", icon: undefined, external: false },
            { label: "Privacy", href: "#privacy", icon: undefined, external: false },
          ].map((link) => {
            const Icon = link.icon;
            return (
              <Link
                key={link.label}
                href={link.href}
                target={link.external ? "_blank" : undefined}
                rel={link.external ? "noopener noreferrer" : undefined}
                className="flex items-center gap-1 px-3 py-2 rounded-xl text-xs font-medium text-foreground/50 hover:text-foreground/80 hover:bg-white/8 transition-all duration-200"
              >
                {Icon && <Icon className="w-3.5 h-3.5" />}
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Copyright */}
        <p className="text-xs text-foreground/35 font-medium">
          © {new Date().getFullYear()} StreamBridge
        </p>
      </div>
    </motion.footer>
  );
}
