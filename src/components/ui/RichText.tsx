import type { ReactNode } from "react";

/**
 * Renders controlled copy text containing **bold** and `code` spans from the
 * content modules. The source strings are owned by this repository's content
 * files, so a simple non-greedy split is safe and no HTML is ever injected.
 */
export function RichText({ text }: { text: string }): ReactNode {
  const segments = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g).filter(Boolean);

  return (
    <>
      {segments.map((segment, index) => {
        if (segment.startsWith("**") && segment.endsWith("**")) {
          return <strong key={index}>{segment.slice(2, -2)}</strong>;
        }
        if (segment.startsWith("`") && segment.endsWith("`")) {
          return <code key={index} className="rounded bg-[#0b2129] px-1.5 py-0.5 font-mono text-[0.9em]">{segment.slice(1, -1)}</code>;
        }
        return <span key={index}>{segment}</span>;
      })}
    </>
  );
}
