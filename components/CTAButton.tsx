import { siteConfig } from "@/lib/content";

interface CTAProps {
  label?: string;
  url?: string;
  variant?: "primary" | "outline" | "ghost" | "sand";
  size?: "sm" | "md" | "lg";
  className?: string;
}

export default function CTAButton({
  label = siteConfig.hero.cta,
  url = siteConfig.applyUrl,
  variant = "primary",
  size = "md",
  className = "",
}: CTAProps) {
  const sizes = {
    sm: "px-5 py-2.5 text-sm",
    md: "px-7 py-3.5 text-base",
    lg: "px-9 py-4 text-lg",
  };
  const styles: Record<string, React.CSSProperties> = {
    primary: { background: "var(--terra)", color: "#fff", borderRadius: "999px" },
    outline:  { background: "transparent", color: "var(--moss)", border: "2px solid var(--moss)", borderRadius: "999px" },
    ghost:    { background: "rgba(250,247,242,0.15)", color: "var(--cream)", border: "2px solid rgba(250,247,242,0.25)", borderRadius: "999px" },
    sand:     { background: "var(--sand)", color: "var(--moss)", borderRadius: "999px" },
  };

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className={`btn-soft inline-flex items-center gap-2 font-semibold transition-all ${sizes[size]} ${className}`}
      style={styles[variant]}
    >
      {label}
      <span aria-hidden>→</span>
    </a>
  );
}
