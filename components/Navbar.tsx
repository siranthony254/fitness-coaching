"use client";
import Link from "next/link";
import { useState } from "react";
import { siteConfig } from "@/lib/content";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header
      className="sticky top-0 z-50"
      style={{
        background: "rgba(250,247,242,0.94)",
        backdropFilter: "blur(12px)",
        borderBottom: "1px solid rgba(45,59,45,0.08)",
      }}
    >
      <nav className="max-w-5xl mx-auto px-5 flex items-center justify-between h-16">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 group">
          {/* Leaf mark */}
          <div
            className="w-7 h-7 leaf flex items-center justify-center text-xs font-semibold"
            style={{ background: "var(--olive)", color: "var(--cream)" }}
          >
            N
          </div>
          <div className="leading-none">
            <span
              className="font-display font-medium text-lg"
              style={{ color: "var(--moss)" }}
            >
              {siteConfig.coachName.split(" ")[0]}
            </span>
            <span className="font-display italic text-lg" style={{ color: "var(--terra)" }}>
              {" "}{siteConfig.coachName.split(" ")[1]}
            </span>
          </div>
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium">
          {[["Home", "/"], ["About", "/about"], ["Programs", "/services"]].map(([label, href]) => (
            <Link
              key={href}
              href={href}
              className="transition-opacity hover:opacity-100"
              style={{ color: "var(--moss)", opacity: 0.6 }}
            >
              {label}
            </Link>
          ))}
          <a
            href={siteConfig.applyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-soft px-5 py-2.5 rounded-full text-sm font-semibold text-white"
            style={{ background: "var(--terra)" }}
          >
            Book Free Call
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden flex flex-col gap-1.5 w-9 h-9 justify-center items-center"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className="block w-5 h-0.5 rounded-full transition-all duration-300"
              style={{
                background: "var(--moss)",
                opacity: i === 1 && open ? 0 : 1,
                transform:
                  i === 0 && open ? "rotate(45deg) translate(4px,4px)"
                  : i === 2 && open ? "rotate(-45deg) translate(4px,-4px)"
                  : "none",
              }}
            />
          ))}
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div
          className="md:hidden px-5 py-6 flex flex-col gap-5 text-sm font-medium"
          style={{ background: "var(--cream)", borderTop: "1px solid rgba(45,59,45,0.07)" }}
        >
          {[["Home", "/"], ["About", "/about"], ["Programs", "/services"]].map(([label, href]) => (
            <Link
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              style={{ color: "var(--moss)", opacity: 0.65 }}
            >
              {label}
            </Link>
          ))}
          <a
            href={siteConfig.applyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-soft text-center py-3.5 rounded-full font-semibold text-white"
            style={{ background: "var(--terra)" }}
          >
            Book Your Free Intro Call →
          </a>
        </div>
      )}
    </header>
  );
}
