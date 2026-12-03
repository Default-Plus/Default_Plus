import React from "react";
import type { FlowNode } from "@/data/project-types";
import InlineCodeText from "./InlineCodeText";

interface ArchitectureFlowProps {
  nodes: FlowNode[];
}

export default function ArchitectureFlow({ nodes }: ArchitectureFlowProps) {
  if (nodes.length === 0) return null;

  return (
    <div
      aria-label="System data flow diagram"
      className="border border-white/10 bg-zinc-950/85 p-4 sm:p-6"
    >
      <div className="mb-4 flex items-center justify-between gap-2 text-[10px] font-mono uppercase tracking-[0.24em] text-gray-500">
        <span>Data &amp; Control Flow</span>
        <span>01 → 0{nodes.length}</span>
      </div>

      <ol className="flex flex-col gap-2.5 lg:flex-row lg:items-stretch lg:gap-2">
        {nodes.map((node, index) => (
          <React.Fragment key={`${node.label}-${index}`}>
            <li className="flex flex-1 flex-col justify-between border border-white/10 bg-white/[0.025] px-3.5 py-3 transition-colors hover:border-blue-500/40">
              <div className="text-[9px] font-mono uppercase tracking-[0.22em] text-emerald-400">
                0{index + 1}
              </div>
              <div className="mt-1 text-xs font-bold text-white sm:text-[13px]">
                <InlineCodeText text={node.label} />
              </div>
              {node.sublabel && (
                <div className="mt-1 text-[11px] leading-snug text-gray-400">
                  <InlineCodeText text={node.sublabel} />
                </div>
              )}
            </li>

            {index < nodes.length - 1 && (
              <li
                aria-hidden="true"
                className="flex items-center justify-center font-mono text-xs text-blue-500/70 lg:px-0.5"
              >
                <span className="lg:hidden">↓</span>
                <span className="hidden lg:inline">→</span>
              </li>
            )}
          </React.Fragment>
        ))}
      </ol>
    </div>
  );
}
