import Link from "next/link";
import { siteConfig } from "@/lib/content";

export default function Footer() {
  return (
    <footer style={{ background: "var(--moss)", color: "rgba(250,247,242,0.55)" }} className="py-14 px-5">
      {/* Soft wave top edge */}
      <div style={{ height: 3, background: "var(--olive)", marginBottom: "3.5rem" }} />

      <div className="max-w-5xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between gap-10 mb-12">
          {/* Brand */}
          <div className="max-w-xs">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 leaf flex items-center justify-center text-sm font-semibold"
                style={{ background: "var(--olive)", color: "var(--cream)" }}>N</div>
              <span className="font-display text-xl" style={{ color: "var(--cream)" }}>
                {siteConfig.coachName}
              </span>
            </div>
            <p className="text-xs leading-relaxed italic font-display text-base mb-5"
              style={{ color: "rgba(250,247,242,0.45)" }}>
              &ldquo;{siteConfig.coachTagline}&rdquo;
            </p>
            <div className="flex gap-3">
              {[["Instagram", siteConfig.instagram], ["TikTok", siteConfig.tiktok]].map(([l, h]) => (
                <a key={l} href={h} target="_blank" rel="noopener noreferrer"
                  className="text-xs px-3 py-1.5 rounded-full transition-opacity hover:opacity-100"
                  style={{ border: "1px solid rgba(250,247,242,0.15)", opacity: 0.55, color: "var(--cream)" }}>
                  {l}
                </a>
              ))}
            </div>
          </div>

          {/* Nav columns */}
          <div className="flex gap-16 text-sm">
            <nav className="flex flex-col gap-2.5">
              <p className="tag mb-2" style={{ color: "rgba(250,247,242,0.3)" }}>Pages</p>
              {[["Home", "/"], ["About", "/about"], ["Programs", "/services"]].map(([l, h]) => (
                <Link key={h} href={h} className="hover:opacity-100 transition-opacity"
                  style={{ color: "rgba(250,247,242,0.5)" }}>{l}</Link>
              ))}
            </nav>
            <nav className="flex flex-col gap-2.5">
              <p className="tag mb-2" style={{ color: "rgba(250,247,242,0.3)" }}>Connect</p>
              <a href={siteConfig.applyUrl} target="_blank" rel="noopener noreferrer"
                style={{ color: "var(--blush)" }} className="hover:opacity-80 transition-opacity font-medium">
                Book Free Call →
              </a>
              <a href={`mailto:${siteConfig.email}`}
                style={{ color: "rgba(250,247,242,0.5)" }} className="hover:opacity-100 transition-opacity">
                {siteConfig.email}
              </a>
            </nav>
          </div>
        </div>

        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4"
          style={{ borderTop: "1px solid rgba(250,247,242,0.08)" }}>
          <p className="text-xs" style={{ color: "rgba(250,247,242,0.25)" }}>
            © {new Date().getFullYear()} {siteConfig.coachName}. All rights reserved.
          </p>
          <a href={siteConfig.applyUrl} target="_blank" rel="noopener noreferrer"
            className="btn-soft px-6 py-2.5 rounded-full text-sm font-semibold"
            style={{ background: "var(--terra)", color: "#fff" }}>
            Book Free Intro Call →
          </a>
        </div>
      </div>
    </footer>
  );
}
