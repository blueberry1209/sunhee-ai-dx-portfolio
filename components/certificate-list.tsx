"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

type CertificateListProps = {
  items: string[];
};

export function CertificateList({ items }: CertificateListProps) {
  const [expanded, setExpanded] = useState(false);
  const visibleItems = expanded ? items : items.slice(0, 4);

  return (
    <div className="grid gap-3">
      <div className="divide-y divide-white/10">
        {visibleItems.map((certificate) => (
          <div key={certificate} className="flex items-start gap-3 py-3 text-sm leading-7 text-[var(--color-body)]">
            <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-accent)]" aria-hidden="true" />
            <span>{certificate}</span>
          </div>
        ))}
      </div>

      {items.length > 4 ? (
        <div className="pt-1">
          <button
            type="button"
            onClick={() => setExpanded((value) => !value)}
            className="focus-ring inline-flex min-h-11 items-center gap-2 rounded-xl border border-[var(--color-line)] bg-transparent px-4 text-sm font-bold text-[var(--color-accent)] transition hover:bg-[rgba(126,200,245,0.08)]"
          >
            {expanded ? "접기" : "자격 더보기"}
            {expanded ? <ChevronUp size={16} aria-hidden="true" /> : <ChevronDown size={16} aria-hidden="true" />}
          </button>
        </div>
      ) : null}
    </div>
  );
}
