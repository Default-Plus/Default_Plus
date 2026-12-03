import React from "react";
import type { ProjectSummary } from "@/data/project-types";

interface ProjectVisualPreviewProps {
  project: ProjectSummary;
  variant?: "card" | "spotlight" | "hero";
}

const ACCENT_STYLES = {
  emerald: {
    glow: "from-emerald-500/20 via-emerald-400/5 to-transparent",
    badge: "text-emerald-400 border-emerald-500/30 bg-emerald-500/10",
  },
  blue: {
    glow: "from-blue-500/20 via-blue-400/5 to-transparent",
    badge: "text-blue-400 border-blue-500/30 bg-blue-500/10",
  },
  purple: {
    glow: "from-purple-500/20 via-purple-400/5 to-transparent",
    badge: "text-purple-400 border-purple-500/30 bg-purple-500/10",
  },
  amber: {
    glow: "from-amber-500/20 via-amber-400/5 to-transparent",
    badge: "text-amber-300 border-amber-500/30 bg-amber-500/10",
  },
} as const;

function SignatureGraphic({ slug }: { slug: string }) {
  switch (slug) {
    case "yeobaek":
      return (
        <div className="flex w-full max-w-[260px] flex-col gap-2.5 border border-white/10 bg-black/55 p-4 backdrop-blur-sm">
          <div className="flex items-center justify-between border-b border-white/10 pb-2 text-[9px] font-mono text-gray-400">
            <div className="flex gap-2">
              <span className="text-emerald-400">일상</span>
              <span>메모</span>
              <span>할 일</span>
            </div>
            <span className="text-emerald-400/80">● Synced</span>
          </div>
          <div className="space-y-1.5">
            <div className="h-2 w-28 rounded-sm bg-white/30" />
            <div className="h-1.5 w-full rounded-sm bg-white/10" />
            <div className="h-1.5 w-4/5 rounded-sm bg-white/10" />
          </div>
          <div className="mt-1 flex items-center gap-2 text-[9px] font-mono text-gray-400">
            <span className="inline-block h-2.5 w-2.5 border border-emerald-400/70 bg-emerald-400/25" />
            <span>3-Way Diff · Drive AppData</span>
          </div>
        </div>
      );

    case "penbridge":
      return (
        <div className="flex w-full max-w-[276px] flex-col gap-2.5 border border-white/10 bg-black/65 p-3.5 backdrop-blur-sm">
          <div className="flex items-center justify-between border-b border-white/10 pb-2 text-[9px] font-mono">
            <div className="flex items-center gap-1.5">
              <span className="inline-flex h-4 w-4 items-center justify-center overflow-hidden rounded-[4px] border border-white/15 bg-[#0B0D12]">
                <svg viewBox="0 0 1024 1024" className="h-3.5 w-3.5">
                  <path
                    d="M 484 362 C 536 318, 606 332, 658 412 C 712 496, 774 584, 868 606 C 772 622, 692 574, 628 486 C 580 420, 536 394, 488 414 Z"
                    fill="#64748B"
                  />
                  <path
                    d="M 156 664 C 272 652, 344 548, 404 446 C 456 358, 514 316, 580 332 C 612 340, 640 364, 662 400 C 626 368, 578 360, 532 406 C 472 466, 412 586, 306 644 C 254 672, 204 674, 156 664 Z"
                    fill="#F8FAFC"
                  />
                  <path
                    d="M 196 668 C 242 672, 286 658, 326 632 C 424 570, 478 462, 534 404 C 572 366, 614 364, 648 386"
                    fill="none"
                    stroke="#38BDF8"
                    strokeWidth="26"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
              <span className="font-bold text-white">PenBridge</span>
            </div>
            <span className="text-sky-300">● USB/Web · 120fps</span>
          </div>

          <div className="flex items-center justify-between gap-1.5 border border-blue-500/30 bg-blue-500/[0.08] px-2.5 py-2 font-mono text-[8px]">
            <div className="text-center">
              <div className="text-white">DXGI</div>
              <div className="text-[7px] text-gray-400">0-Copy</div>
            </div>
            <span className="text-sky-400">→</span>
            <div className="text-center">
              <div className="text-sky-300">NVENC</div>
              <div className="text-[7px] text-gray-400">H.264</div>
            </div>
            <span className="text-sky-400">⇄</span>
            <div className="text-center">
              <div className="text-emerald-300">Stylus</div>
              <div className="text-[7px] text-gray-400">Win Ink</div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-1.5 font-mono text-[8px]">
            <div className="border border-white/10 bg-white/[0.03] px-2 py-1">
              <div className="text-gray-500">Pressure</div>
              <div className="mt-1 h-1 w-full bg-white/10">
                <div className="h-full w-4/5 bg-sky-400" />
              </div>
            </div>
            <div className="border border-white/10 bg-white/[0.03] px-2 py-1">
              <div className="text-gray-500">Clients</div>
              <div className="text-sky-300">Tab · iPad</div>
            </div>
            <div className="border border-white/10 bg-white/[0.03] px-2 py-1">
              <div className="text-gray-500">Binary</div>
              <div className="text-emerald-400">1.47 MB</div>
            </div>
          </div>
        </div>
      );

    case "sem-ledger":
      return (
        <div className="flex w-full max-w-[270px] flex-col gap-2.5 border border-white/10 bg-black/60 p-3.5 backdrop-blur-sm">
          <div className="flex items-center justify-between border-b border-white/10 pb-2 text-[9px] font-mono">
            <div className="flex items-center gap-1.5">
              <span className="inline-flex h-3.5 w-3.5 items-center justify-center rounded-[3px] border border-white/15 bg-[#0B0F1A]">
                <svg viewBox="0 0 512 512" className="h-3 w-3">
                  <circle cx="154" cy="186" r="40" fill="#E2E8F0" fillOpacity="0.35" />
                  <rect x="218" y="148" width="172" height="76" rx="38" fill="#F8FAFC" />
                  <rect x="122" y="288" width="172" height="76" rx="38" fill="#3B82F6" />
                  <circle cx="358" cy="326" r="40" fill="#10B981" />
                </svg>
              </span>
              <span className="font-bold text-white">Sem</span>
            </div>
            <span className="text-emerald-400/85">0ms Parser</span>
          </div>

          <div className="border border-blue-500/35 bg-blue-500/[0.08] px-2.5 py-1.5 font-mono text-[9px]">
            <div className="text-gray-200">&gt; 어제 초밥 1.8만</div>
            <div className="mt-1 flex items-center gap-1.5 text-[8px]">
              <span className="bg-rose-500/20 px-1.5 py-0.5 text-rose-300">-18,000원</span>
              <span className="bg-white/10 px-1.5 py-0.5 text-gray-300">식비</span>
              <span className="text-gray-400">어제</span>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-1.5 font-mono text-[8px]">
            <div className="border border-white/10 bg-white/[0.03] px-2 py-1">
              <div className="text-gray-500">14일</div>
              <div className="text-emerald-400">+25만</div>
            </div>
            <div className="border border-white/10 bg-white/[0.03] px-2 py-1">
              <div className="text-gray-500">15일</div>
              <div className="text-emerald-400/70">무지출 ●</div>
            </div>
            <div className="border border-blue-500/30 bg-blue-500/10 px-2 py-1">
              <div className="text-blue-300">오늘</div>
              <div className="text-rose-300">-17,000</div>
            </div>
          </div>
        </div>
      );

    case "chan-fridge":
      return (
        <div className="flex w-full max-w-[270px] flex-col gap-2.5 border border-white/10 bg-black/60 p-3.5 backdrop-blur-sm">
          <div className="flex items-center justify-between border-b border-white/10 pb-2 text-[9px] font-mono">
            <div className="flex items-center gap-1.5">
              <span className="inline-flex h-3.5 w-3.5 items-center justify-center overflow-hidden rounded-[3px] border border-white/15 bg-[#070D19]">
                <svg viewBox="0 0 512 512" className="h-3.5 w-3.5">
                  <polygon points="260,104 476,36 476,476 260,408" fill="#38BDF8" fillOpacity="0.35" />
                  <rect x="252" y="104" width="26" height="304" rx="13" fill="#7DD3FC" />
                  <path d="M102 114 C102 96.5 116.5 82.8 133.9 85 L245 99.5 C256 100.9 264 110.2 264 121.3 V204 C264 210 259 214.8 253 214.4 L112 205.5 C106.4 205.1 102 200.5 102 194.8 V114 Z" fill="#E0F2FE" />
                  <path d="M102 234 C102 228.3 106.4 223.7 112 223.4 L253 229.2 C259 229.5 264 234.4 264 240.4 V390.7 C264 401.8 256 411.1 245 412.5 L133.9 427 C116.5 429.2 102 415.5 102 398 V234 Z" fill="#FFFFFF" />
                  <circle cx="344" cy="188" r="20" fill="#10B981" />
                  <circle cx="344" cy="256" r="20" fill="#F59E0B" />
                  <circle cx="344" cy="324" r="20" fill="#F43F5E" />
                </svg>
              </span>
              <span className="font-bold text-white">찬</span>
              <span className="text-[8px] text-gray-500">CHAN</span>
            </div>
            <span className="text-sky-300/90">Offline PWA</span>
          </div>

          <div className="border border-emerald-500/35 bg-emerald-500/[0.08] px-2.5 py-1.5 font-mono text-[9px]">
            <div className="text-gray-200">&gt; 삼겹살 냉동 3팩 14일</div>
            <div className="mt-1 flex items-center gap-1.5 text-[8px]">
              <span className="bg-sky-500/20 px-1.5 py-0.5 text-sky-300">냉동</span>
              <span className="bg-white/10 px-1.5 py-0.5 text-gray-300">3팩</span>
              <span className="text-emerald-300">D-14</span>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-1.5 font-mono text-[8px]">
            <div className="border border-rose-500/30 bg-rose-500/10 px-2 py-1">
              <div className="text-gray-400">두부</div>
              <div className="text-rose-300">D-1 ●</div>
            </div>
            <div className="border border-amber-500/30 bg-amber-500/10 px-2 py-1">
              <div className="text-gray-400">우유</div>
              <div className="text-amber-300">D-4 ●</div>
            </div>
            <div className="border border-emerald-500/30 bg-emerald-500/10 px-2 py-1">
              <div className="text-gray-400">삼겹살</div>
              <div className="text-emerald-300">D-14 ●</div>
            </div>
          </div>
        </div>
      );

    case "cafe-de-receipt":
      return (
        <div className="flex items-center gap-4">
          {/* 3-Track Ambience Mixer Dock Preview */}
          <div className="w-28 space-y-2 rounded-lg border border-amber-200/20 bg-[#F1ECE2]/10 p-2.5 font-mono text-[8px] text-amber-100/80">
            <div className="flex items-center justify-between border-b border-white/10 pb-1 text-[7px] text-amber-200/70">
              <span>AMBIENCE</span>
              <span className="h-1.5 w-1.5 rounded-full bg-amber-300" />
            </div>
            {[
              { label: "RAIN", width: "35%" },
              { label: "DRIP", width: "55%" },
              { label: "CAFE", width: "80%" },
            ].map((track) => (
              <div key={track.label} className="space-y-1">
                <div className="flex justify-between text-[7px] text-gray-400">
                  <span>{track.label}</span>
                  <span>{track.width}</span>
                </div>
                <div className="h-1 w-full rounded-full bg-white/10">
                  <div
                    className="h-full rounded-full bg-amber-300/80"
                    style={{ width: track.width }}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Thermal Receipt Paper Preview */}
          <div className="flex flex-col items-center">
            <div className="h-1.5 w-28 rounded-full bg-zinc-900 border border-white/15" />
            <div className="-mt-0.5 w-24 border-t-2 border-dashed border-zinc-400/60 bg-[#fbf9f5] px-2.5 py-2.5 font-mono text-[7px] text-zinc-800 shadow-lg">
              <div className="border-b border-dashed border-zinc-400 pb-1 text-center font-bold tracking-wider text-zinc-900">
                CAFÉ DE RECEIPT
              </div>
              <div className="mt-1.5 space-y-1">
                <div className="text-[6px] text-zinc-400">[ FOCUS ]</div>
                <div className="h-1 w-full rounded bg-zinc-800/80" />
                <div className="h-1 w-3/4 rounded bg-zinc-500/50" />
              </div>
              <div className="mt-2 flex justify-center gap-[2px] border-t border-dashed border-zinc-300 pt-1.5 opacity-80">
                {[2, 1, 3, 1, 2, 1, 3, 2, 1].map((w, idx) => (
                  <span
                    key={idx}
                    className="h-3 bg-zinc-800"
                    style={{ width: `${w}px` }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      );

    case "archive-cat":
      return (
        <div className="flex items-center gap-2.5 text-[9px] font-mono">
          <div className="border border-white/15 bg-black/60 px-2.5 py-2 text-gray-300">
            MiniLM
            <div className="text-[8px] text-purple-400">Local Vec</div>
          </div>
          <span className="text-purple-400">→</span>
          <div className="border border-purple-400/40 bg-purple-500/15 px-2.5 py-2 text-white">
            ChromaDB
            <div className="text-[8px] text-purple-300">Persistent</div>
          </div>
          <span className="text-purple-400">→</span>
          <div className="border border-white/15 bg-black/60 px-2.5 py-2 text-gray-300">
            Gemini
            <div className="text-[8px] text-emerald-400">Grounded</div>
          </div>
        </div>
      );

    case "bowone-portfolio":
      return (
        <div className="grid w-full max-w-[240px] grid-cols-3 gap-2">
          <div className="col-span-2 flex h-16 flex-col justify-between border border-amber-400/30 bg-amber-500/10 p-2 font-mono text-[8px] text-amber-200">
            <span>270+ ASSETS</span>
            <span className="text-white/50">schema.json</span>
          </div>
          <div className="h-16 border border-white/10 bg-white/[0.04]" />
          <div className="h-10 border border-white/10 bg-white/[0.03]" />
          <div className="col-span-2 flex h-10 items-center justify-between border border-white/10 bg-black/60 px-2.5 font-mono text-[8px] text-gray-400">
            <span>CI/CD Pipeline</span>
            <span className="text-emerald-400">Verified</span>
          </div>
        </div>
      );

    case "exam-hub":
      return (
        <div className="w-full max-w-[240px] space-y-2.5 border border-white/10 bg-black/55 p-3.5">
          <div className="flex items-center justify-between text-[9px] font-mono">
            <span className="text-blue-400">Q.14 / 20</span>
            <span className="text-emerald-400">92% ACC</span>
          </div>
          <div className="h-1 w-full bg-white/10">
            <div className="h-full w-3/4 bg-blue-500" />
          </div>
          <div className="grid grid-cols-2 gap-1.5 pt-1 text-[8px] font-mono text-gray-400">
            <div className="border border-white/10 px-2 py-1">A. Option</div>
            <div className="border border-blue-500/50 bg-blue-500/15 px-2 py-1 text-blue-200">
              B. Correct ✓
            </div>
          </div>
        </div>
      );

    case "nsmc-sentiment-lab":
    default:
      return (
        <div className="flex items-center gap-4">
          <div className="grid grid-cols-4 gap-1 border border-white/10 bg-black/55 p-2.5">
            {[
              0.9, 0.2, 0.35, 0.15, 0.25, 0.85, 0.4, 0.2, 0.3, 0.5, 0.92, 0.65,
              0.1, 0.3, 0.7, 0.88,
            ].map((val, i) => (
              <div
                key={i}
                className="h-3.5 w-3.5 bg-purple-400"
                style={{ opacity: val }}
              />
            ))}
          </div>
          <div className="space-y-1 font-mono text-[9px]">
            <div className="text-purple-300">BERT 90.3%</div>
            <div className="text-gray-300">Scratch 83.5%</div>
            <div className="text-emerald-400">25.3× Lighter</div>
          </div>
        </div>
      );
  }
}

export default function ProjectVisualPreview({
  project,
  variant = "card",
}: ProjectVisualPreviewProps) {
  const accent = ACCENT_STYLES[project.accent];
  const isHero = variant === "hero";
  const isSpotlight = variant === "spotlight";

  return (
    <div
      className={`relative overflow-hidden border border-white/10 bg-zinc-950 ${
        isHero
          ? "min-h-[240px] p-5 sm:p-8 md:min-h-[320px] md:p-10"
          : isSpotlight
            ? "h-full min-h-[260px] p-4 sm:p-5 md:p-6"
            : "min-h-[248px] p-4 sm:aspect-[16/10] sm:min-h-0 sm:p-5 md:p-6"
      } flex flex-col justify-between transition-colors duration-300 group-hover:border-blue-500/40`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.12]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.12) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />

      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${accent.glow} opacity-60 transition-opacity duration-500 group-hover:opacity-100`}
      />

      <div className="relative z-10 flex flex-wrap items-center justify-between gap-x-2.5 gap-y-1.5 sm:flex-nowrap">
        <span className="min-w-0 text-[10px] font-mono uppercase tracking-[0.14em] text-emerald-400 sm:truncate sm:tracking-[0.22em]">
          {project.id} {"//"} {project.category}
        </span>
        <span
          className={`shrink-0 border px-2 py-0.5 text-[9px] font-mono uppercase tracking-widest ${accent.badge}`}
        >
          {project.status} · {project.year}
        </span>
      </div>

      <div className="relative z-10 my-3 flex flex-1 items-center justify-center scale-[0.88] transition-transform duration-500 ease-out group-hover:scale-[0.91] sm:my-4 sm:scale-100 sm:group-hover:scale-[1.03]">
        <SignatureGraphic slug={project.slug} />
      </div>

      <div
        className={`relative z-10 flex items-center justify-between gap-2 border-t border-white/[0.08] pt-3 ${
          isHero || isSpotlight ? "flex-wrap" : "flex-nowrap"
        }`}
      >
        <div
          className={`flex min-w-0 items-center gap-1.5 ${
            isHero || isSpotlight
              ? "flex-wrap"
              : "flex-wrap sm:flex-nowrap sm:overflow-hidden"
          }`}
        >
          {project.techStack.slice(0, isHero ? 7 : isSpotlight ? 5 : 3).map((tech) => (
            <span
              key={tech}
              className="shrink-0 border border-white/10 bg-black/50 px-2 py-0.5 text-[9px] font-mono text-gray-300"
            >
              {tech}
            </span>
          ))}
          {!isHero && project.techStack.length > (isSpotlight ? 5 : 3) && (
            <span className="shrink-0 px-1.5 py-0.5 text-[9px] font-mono text-gray-500">
              +{project.techStack.length - (isSpotlight ? 5 : 3)}
            </span>
          )}
        </div>
        {!isHero && !isSpotlight && (
          <span className="hidden shrink-0 whitespace-nowrap text-[10px] font-mono uppercase tracking-widest text-gray-400 transition-colors group-hover:text-white sm:inline">
            Read Case Study →
          </span>
        )}
      </div>
    </div>
  );
}
