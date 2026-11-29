import React from "react";

interface InlineCodeTextProps {
  text: string;
}

export default function InlineCodeText({ text }: InlineCodeTextProps) {
  const parts = text.split(/(`[^`]+`)/g);

  return (
    <>
      {parts.map((part, index) => {
        if (part.startsWith("`") && part.endsWith("`") && part.length > 2) {
          return (
            <code
              key={index}
              className="rounded-[2px] border border-white/10 bg-white/[0.06] px-1.5 py-0.5 font-mono text-[0.88em] text-blue-300"
            >
              {part.slice(1, -1)}
            </code>
          );
        }

        return <React.Fragment key={index}>{part}</React.Fragment>;
      })}
    </>
  );
}
