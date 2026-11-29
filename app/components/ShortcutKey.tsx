"use client";

import React, { useSyncExternalStore } from "react";

function subscribeNoop() {
  return () => {};
}

function getIsMacSnapshot(): boolean {
  const platform = navigator.platform || navigator.userAgent;
  return /mac|iphone|ipad|ipod/i.test(platform);
}

function getServerSnapshot(): boolean {
  return false;
}

interface ShortcutKeyProps {
  iconSize?: number;
}

export default function ShortcutKey({ iconSize = 11 }: ShortcutKeyProps) {
  const isMac = useSyncExternalStore(
    subscribeNoop,
    getIsMacSnapshot,
    getServerSnapshot
  );

  if (isMac) {
    return (
      <span className="inline-flex items-center gap-1">
        <svg
          width={iconSize}
          height={iconSize}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M15 6v12a3 3 0 1 0 3-3H6a3 3 0 1 0 3 3V6a3 3 0 1 0-3 3h12a3 3 0 1 0-3-3" />
        </svg>
        <span>K</span>
      </span>
    );
  }

  return <span>Ctrl K</span>;
}
