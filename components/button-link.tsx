import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { clsx } from "clsx";

type ButtonLinkProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary";
};

export function ButtonLink({ href, children, variant = "primary" }: ButtonLinkProps) {
  const className = clsx(
    "focus-ring inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-5 text-[16px] font-bold transition duration-200",
    variant === "primary" &&
      "bg-[var(--color-accent)] text-[var(--color-navy)] shadow-[0_16px_40px_rgba(0,0,0,0.22)] hover:-translate-y-0.5 hover:bg-[var(--color-accent-strong)]",
    variant === "secondary" &&
      "border border-[var(--color-line)] bg-transparent text-[var(--color-accent)] hover:-translate-y-0.5 hover:bg-[rgba(126,200,245,0.08)]"
  );

  if (href.startsWith("mailto:")) {
    return (
      <a href={href} className={className}>
        {children}
        <ArrowRight aria-hidden="true" size={17} />
      </a>
    );
  }

  return (
    <Link
      href={href}
      className={className}
    >
      {children}
      <ArrowRight aria-hidden="true" size={17} />
    </Link>
  );
}
