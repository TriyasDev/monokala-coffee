import Link from "next/link";
import type { ReactNode } from "react";

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "outline";
};

const base =
  "inline-flex min-h-12 items-center justify-center rounded-md px-6 font-body text-lg font-bold transition-colors";

const variants = {
  primary: "bg-accent text-on-accent hover:opacity-90",
  outline: "border-2 border-primary text-primary hover:bg-primary hover:text-surface",
};

export function ButtonLink({ href, children, variant = "primary" }: ButtonLinkProps) {
  return (
    <Link href={href} className={`${base} ${variants[variant]}`}>
      {children}
    </Link>
  );
}