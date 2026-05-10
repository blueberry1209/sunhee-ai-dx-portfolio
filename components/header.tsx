"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { navItems } from "@/data/site-content";

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-[var(--color-line)]/55 bg-[rgba(17,17,17,0.86)] backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-[1240px] items-center justify-between px-5 md:px-8">
        <Link href="/" className="focus-ring rounded-md text-white">
          <span className="block text-[16px] font-extrabold tracking-[0.12em] text-[var(--color-body)]">강사 Portfolio</span>
        </Link>

        <nav aria-label="주요 메뉴" className="hidden items-center gap-2 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={`/${item.href}`}
              className="focus-ring rounded-xl px-4 py-2 text-[15px] font-medium text-[var(--color-body)] transition hover:text-[var(--color-accent)]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <button
          type="button"
          className="focus-ring inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--color-line)] bg-[rgba(255,255,255,0.04)] text-white md:hidden"
          onClick={() => setOpen((value) => !value)}
          aria-label="메뉴 열기"
          aria-expanded={open}
        >
          {open ? <X size={19} /> : <Menu size={19} />}
        </button>
      </div>

      {open ? (
        <nav className="border-t border-[var(--color-line)] bg-[var(--color-bg)] px-5 py-3 md:hidden" aria-label="모바일 메뉴">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={`/${item.href}`}
              onClick={() => setOpen(false)}
              className="block rounded-xl px-3 py-3 text-sm font-semibold text-[var(--color-body)]"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      ) : null}
    </header>
  );
}
