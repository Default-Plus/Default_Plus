"use client";

import React from "react";
import { SITE_CONFIG } from "@/data/profile";
import { useSceneUI } from "./PersistentScene";
import ShortcutKey from "./ShortcutKey";

interface FooterProps {
  variant?: "home" | "subpage";
  maxWidthClass?: string;
}

export default function Footer({
  variant = "subpage",
  maxWidthClass = "max-w-7xl",
}: FooterProps) {
  const { openPalette } = useSceneUI();
  const isHome = variant === "home";

  return (
    <footer
      className={
        isHome
          ? `mx-auto flex w-full ${maxWidthClass} items-end justify-between px-5 py-5 font-mono text-[9px] uppercase tracking-[0.2em] text-gray-500 sm:px-6 sm:py-7 sm:tracking-[0.35em] md:px-12`
          : `mx-auto flex w-full ${maxWidthClass} flex-wrap items-center justify-between gap-3 border-t border-white/10 px-5 py-7 font-mono text-[10px] uppercase tracking-[0.2em] text-gray-500 sm:px-6 sm:py-8 sm:tracking-[0.28em] md:px-12`
      }
    >
      <div>{SITE_CONFIG.location}</div>

      <button
        type="button"
        onClick={openPalette}
        className="hidden items-center gap-1.5 text-gray-500 transition-colors hover:text-gray-300 md:inline-flex"
      >
        <span>Press</span>
        <ShortcutKey iconSize={10} />
        <span>to Navigate · {SITE_CONFIG.version}</span>
      </button>

      <div>© 2026 {SITE_CONFIG.handle}</div>
    </footer>
  );
}
