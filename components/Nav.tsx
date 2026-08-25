"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "./Logo";

const links = [
  { href: "/", label: "About" },
  { href: "/research", label: "Research" },
  { href: "/people", label: "People" },
  { href: "/updates", label: "Updates" },
  { href: "/contact", label: "Contact" },
];

export default function Nav() {
  const pathname = usePathname();
  return (
    <header className="sticky top-0 z-30 border-b border-line/60 backdrop-blur-md bg-ink/70">
      <div className="mx-auto max-w-6xl px-6 lg:px-10 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 group">
          <Logo className="h-7 w-7 text-ivory" />
          <div className="leading-tight">
            <div className="font-sans text-[13px] tracking-wider2 text-ivory">
              NRDL
            </div>
            <div className="font-sans text-[9px] tracking-wider3 text-muted uppercase">
              Neural Representation Dynamics Lab
            </div>
          </div>
        </Link>
        <nav className="hidden md:flex items-center gap-8">
          {links.map((l) => {
            const active =
              l.href === "/" ? pathname === "/" : pathname.startsWith(l.href);
            return (
              <Link
                key={l.href}
                href={l.href}
                className={`text-[12px] tracking-wider2 uppercase transition-colors ${
                  active ? "text-ivory" : "text-muted hover:text-ivory"
                }`}
              >
                {l.label}
              </Link>
            );
          })}
        </nav>
        <nav className="md:hidden">
          <details className="relative">
            <summary className="list-none cursor-pointer text-muted hover:text-ivory">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                <path
                  d="M4 7h16M4 12h16M4 17h16"
                  stroke="currentColor"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                />
              </svg>
            </summary>
            <div className="absolute right-0 mt-3 w-52 card p-3">
              {links.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className="block px-2 py-2 text-[12px] tracking-wider2 uppercase text-muted hover:text-ivory"
                >
                  {l.label}
                </Link>
              ))}
            </div>
          </details>
        </nav>
      </div>
    </header>
  );
}
