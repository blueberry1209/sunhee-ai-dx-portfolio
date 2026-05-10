"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

type ExperienceItem = {
  date: string;
  title: string;
  audience: string;
  topic: string;
  format: string;
  output: string;
};

type ExperienceListProps = {
  items: ExperienceItem[];
};

const fieldClassName =
  "rounded-[18px] border border-[rgba(126,200,245,0.2)] bg-[rgba(255,255,255,0.02)] px-4 py-3";

export function ExperienceList({ items }: ExperienceListProps) {
  const [expanded, setExpanded] = useState(false);
  const visibleItems = expanded ? items : items.slice(0, 4);

  return (
    <div className="grid gap-5">
      {visibleItems.map((item) => (
        <article
          key={`${item.date}-${item.title}`}
          className="card-panel rounded-[28px] p-6 transition duration-300 hover:-translate-y-1 hover:border-[rgba(126,200,245,0.72)]"
        >
          <span className="inline-flex rounded-full border border-[var(--color-line)] bg-[rgba(126,200,245,0.08)] px-3 py-2 text-xs font-bold tracking-[0.12em] text-[var(--color-accent)]">
            {item.date}
          </span>
          <h3 className="mt-5 max-w-xl text-[26px] font-extrabold leading-[1.3] tracking-[-0.025em] text-white">{item.title}</h3>
          <div className="mt-5 grid gap-3 md:grid-cols-2">
            <div className={fieldClassName}>
              <p className="text-[12px] font-bold tracking-[0.12em] text-[var(--color-accent)]">대상</p>
              <p className="mt-1 text-[15px] font-semibold leading-6 text-white">{item.audience}</p>
            </div>
            <div className={fieldClassName}>
              <p className="text-[12px] font-bold tracking-[0.12em] text-[var(--color-accent)]">주제</p>
              <p className="mt-1 text-[15px] font-semibold leading-6 text-white">{item.topic}</p>
            </div>
            <div className={fieldClassName}>
              <p className="text-[12px] font-bold tracking-[0.12em] text-[var(--color-accent)]">교육 방식</p>
              <p className="mt-1 text-[15px] font-semibold leading-6 text-white">{item.format}</p>
            </div>
            <div className={fieldClassName}>
              <p className="text-[12px] font-bold tracking-[0.12em] text-[var(--color-accent)]">운영 결과</p>
              <p className="mt-1 text-[15px] font-semibold leading-6 text-white">{item.output}</p>
            </div>
          </div>
        </article>
      ))}

      {items.length > 4 ? (
        <div className="pt-2">
          <button
            type="button"
            onClick={() => setExpanded((value) => !value)}
            className="focus-ring inline-flex min-h-12 items-center gap-2 rounded-xl border border-[var(--color-line)] bg-transparent px-5 text-sm font-bold text-[var(--color-accent)] transition hover:bg-[rgba(126,200,245,0.08)]"
          >
            {expanded ? "접기" : "운영 사례 더보기"}
            {expanded ? <ChevronUp size={16} aria-hidden="true" /> : <ChevronDown size={16} aria-hidden="true" />}
          </button>
        </div>
      ) : null}
    </div>
  );
}
