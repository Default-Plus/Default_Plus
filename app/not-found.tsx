import React from "react";
import Link from "next/link";
import Footer from "./components/Footer";

export default function NotFound() {
  return (
    <div className="relative flex min-h-[100dvh] flex-col justify-between page-animate">
      <main className="mx-auto flex w-full max-w-4xl flex-1 flex-col items-start justify-center px-5 pt-28 pb-16 sm:px-6 md:px-12">
        <div className="mb-4 text-[10px] font-mono uppercase tracking-[0.4em] text-emerald-400">
          Error 404 {"//"} Route Not Found
        </div>
        <h1 className="mb-5 text-5xl font-black leading-none tracking-tighter sm:text-7xl md:text-8xl">
          Off the <span className="text-blue-500">Grid.</span>
        </h1>
        <p className="mb-9 max-w-lg text-sm leading-relaxed text-gray-400 sm:text-base">
          요청하신 페이지를 찾을 수 없습니다. 주소가 변경되었거나 존재하지 않는
          경로입니다.
        </p>

        <div className="flex flex-wrap items-center gap-3">
          <Link
            href="/"
            className="bg-white px-6 py-3 text-xs font-mono font-bold uppercase tracking-[0.22em] text-black transition-colors hover:bg-blue-600 hover:text-white"
          >
            Back to Home
          </Link>
          <Link
            href="/projects"
            className="border border-white/15 bg-white/[0.04] px-6 py-3 text-xs font-mono font-bold uppercase tracking-[0.22em] text-gray-200 transition-colors hover:border-white/40 hover:bg-white/[0.08] hover:text-white"
          >
            View Archive →
          </Link>
        </div>
      </main>

      <Footer maxWidthClass="max-w-4xl" />
    </div>
  );
}
