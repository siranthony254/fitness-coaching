import { siteConfig } from "@/lib/content";
import CTAButton from "@/components/CTAButton";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: `Programs | ${siteConfig.coachName}`,
  description: "Gentle, sustainable fitness coaching for young adults. From a free 7-day reset to a full 16-week body transformation.",
};

export default function ServicesPage() {
  const { offers, steps, testimonials, faqs, stats } = siteConfig;

  return (
    <>
      {/* ── HERO ─────────────────────────────────────────── */}
      <section className="relative py-28 px-5 overflow-hidden" style={{ background: "var(--fog)" }}>
        <div className="petal absolute -top-10 right-0 w-72 h-72 opacity-20 pointer-events-none"
          style={{ background: "var(--blush)" }} />
        <div className="relative max-w-3xl mx-auto text-center">
          <p className="tag mb-5" style={{ color: "var(--terra)" }}>Work With Me</p>
          <h1 className="font-display font-medium mb-6 leading-tight"
            style={{ fontSize: "clamp(2.5rem, 6vw, 4.5rem)", color: "var(--moss)" }}>
            Choose Your<br />
            <em style={{ color: "var(--terra)" }}>Starting Point</em>
          </h1>
          <p className="text-lg leading-relaxed"
            style={{ color: "rgba(45,59,45,0.6)", maxWidth: "46ch", margin: "0 auto" }}>
            Every programme is built around your real life — not a perfect version of it. Start wherever you are.
          </p>
        </div>
      </section>

      {/* ── STATS BAR ────────────────────────────────────── */}
      <div className="py-8 px-5" style={{ background: "var(--olive)" }}>
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-0">
          {stats.map((s: {number: string; label: string}, i: number) => (
            <div key={i} className="px-6 py-2 text-center"
              style={{ borderRight: i < stats.length - 1 ? "1px solid rgba(250,247,242,0.2)" : "none" }}>
              <p className="font-display text-2xl md:text-3xl" style={{ color: "var(--cream)" }}>{s.number}</p>
              <p className="text-xs mt-1" style={{ color: "rgba(250,247,242,0.55)" }}>{s.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ── OFFERS ──────────────────────────────────────── */}
      <section className="py-24 px-5" style={{ background: "var(--cream)" }}>
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-3 gap-6">
            {offers.map((offer: typeof siteConfig.offers[0], i: number) => (
              <div key={i}
                className={`card-soft rounded-3xl flex flex-col relative overflow-hidden ${offer.highlight ? "md:scale-105" : ""}`}
                style={{
                  background: offer.highlight ? "var(--moss)" : "var(--white)",
                  border: offer.highlight ? "none" : "1px solid rgba(45,59,45,0.08)",
                  boxShadow: offer.highlight ? "0 24px 60px rgba(45,59,45,0.2)" : undefined,
                }}>

                {offer.highlight && (
                  <>
                    <div className="petal absolute -top-10 -right-10 w-40 h-40 opacity-20"
                      style={{ background: "var(--terra)" }} />
                    <div className="absolute top-5 right-5 px-3 py-1 rounded-full text-xs font-semibold"
                      style={{ background: "var(--terra)", color: "#fff" }}>
                      Best Results
                    </div>
                  </>
                )}

                <div className="p-8 flex-1 flex flex-col relative">
                  <div className="flex items-center justify-between mb-5">
                    <span className="tag"
                      style={{ color: offer.highlight ? "rgba(250,247,242,0.4)" : "var(--terra)" }}>
                      {offer.tier}
                    </span>
                    {offer.duration && (
                      <span className="text-xs px-2.5 py-1 rounded-full font-medium"
                        style={{
                          background: offer.highlight ? "rgba(250,247,242,0.1)" : "var(--fog)",
                          color: offer.highlight ? "rgba(250,247,242,0.6)" : "rgba(45,59,45,0.6)",
                        }}>
                        {offer.duration}
                      </span>
                    )}
                  </div>

                  <h3 className="font-display text-2xl font-medium mb-3 leading-snug"
                    style={{ color: offer.highlight ? "var(--cream)" : "var(--moss)" }}>
                    {offer.name}
                  </h3>
                  <p className="text-sm leading-relaxed mb-6 flex-1"
                    style={{ color: offer.highlight ? "rgba(250,247,242,0.6)" : "rgba(45,59,45,0.6)" }}>
                    {offer.desc}
                  </p>

                  {offer.includes && (
                    <ul className="space-y-2.5 mb-8">
                      {offer.includes.map((item: string, j: number) => (
                        <li key={j} className="flex items-start gap-2.5 text-sm">
                          <span className="shrink-0 mt-0.5"
                            style={{ color: offer.highlight ? "var(--sage-pale)" : "var(--olive)" }}>✓</span>
                          <span style={{ color: offer.highlight ? "rgba(250,247,242,0.7)" : "rgba(45,59,45,0.65)" }}>
                            {item}
                          </span>
                        </li>
                      ))}
                    </ul>
                  )}

                  <a href={offer.ctaUrl}
                    target={offer.tier === "Free" ? "_self" : "_blank"}
                    rel="noopener noreferrer"
                    className="btn-soft text-center py-3.5 rounded-full font-semibold text-sm relative"
                    style={{
                      background: offer.highlight ? "var(--terra)" : "var(--fog)",
                      color: offer.highlight ? "#fff" : "var(--moss)",
                      border: offer.highlight ? "none" : "2px solid rgba(45,59,45,0.12)",
                    }}>
                    {offer.cta} →
                  </a>
                </div>
              </div>
            ))}
          </div>

          <p className="text-center text-xs mt-8" style={{ color: "rgba(45,59,45,0.45)" }}>
            Not sure where to start? The free intro call will help us figure that out together.
          </p>
        </div>
      </section>

      {/* ── HOW IT WORKS ────────────────────────────────── */}
      <section className="py-24 px-5" style={{ background: "var(--fog)" }}>
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <p className="tag mb-4" style={{ color: "var(--olive)" }}>The Process</p>
            <h2 className="font-display font-medium"
              style={{ fontSize: "clamp(1.8rem,4vw,2.8rem)", color: "var(--moss)" }}>
              Four Steps to Feeling Different
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-5">
            {steps.map((step: typeof siteConfig.steps[0], i: number) => (
              <div key={i} className="card-soft rounded-2xl p-6"
                style={{ background: "var(--white)", border: "1px solid rgba(45,59,45,0.07)" }}>
                <p className="font-display text-4xl mb-4"
                  style={{ color: "var(--blush)", opacity: 0.55, lineHeight: 1 }}>
                  {step.no}
                </p>
                <h3 className="font-semibold text-sm mb-2" style={{ color: "var(--moss)" }}>{step.title}</h3>
                <p className="text-xs leading-relaxed" style={{ color: "rgba(45,59,45,0.55)" }}>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURED TESTIMONIAL ────────────────────────── */}
      <section className="py-20 px-5" style={{ background: "var(--blush)" }}>
        <div className="max-w-3xl mx-auto">
          <div className="rounded-3xl p-10 md:p-14 relative overflow-hidden"
            style={{ background: "var(--cream)", border: "1px solid rgba(45,59,45,0.08)" }}>
            <div className="petal absolute -top-8 -left-8 w-40 h-40 opacity-20"
              style={{ background: "var(--terra)" }} />
            <div className="relative">
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <span key={i} style={{ color: "var(--terra)" }}>★</span>
                ))}
              </div>
              <p className="font-display text-2xl md:text-3xl italic leading-relaxed mb-8"
                style={{ color: "var(--moss)" }}>
                &ldquo;{testimonials[1].quote}&rdquo;
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full flex items-center justify-center font-semibold text-white"
                  style={{ background: "var(--terra)" }}>
                  TA
                </div>
                <div>
                  <p className="font-semibold" style={{ color: "var(--moss)" }}>{testimonials[1].name}</p>
                  <p className="text-xs" style={{ color: "rgba(45,59,45,0.5)" }}>
                    Age {testimonials[1].age} · {testimonials[1].location} · {testimonials[1].result}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FAQ ─────────────────────────────────────────── */}
      <section className="py-24 px-5" style={{ background: "var(--cream)" }}>
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-14">
            <p className="tag mb-4" style={{ color: "var(--terra)" }}>FAQ</p>
            <h2 className="font-display font-medium"
              style={{ fontSize: "clamp(1.8rem,4vw,2.8rem)", color: "var(--moss)" }}>
              Things People Usually Ask
            </h2>
          </div>
          <div className="space-y-4">
            {faqs.map((faq: typeof siteConfig.faqs[0], i: number) => (
              <div key={i} className="rounded-2xl px-7 py-6"
                style={{ background: "var(--fog)", border: "1px solid rgba(45,59,45,0.07)" }}>
                <h3 className="font-semibold mb-3 text-sm" style={{ color: "var(--moss)" }}>{faq.q}</h3>
                <p className="text-sm leading-relaxed" style={{ color: "rgba(45,59,45,0.65)" }}>{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FINAL CTA ────────────────────────────────────── */}
      <section className="py-28 px-5 text-center relative overflow-hidden"
        style={{ background: "var(--moss)" }}>
        <div className="petal absolute top-0 left-0 w-80 h-80 opacity-15 pointer-events-none"
          style={{ background: "var(--olive)" }} />
        <div className="petal2 absolute bottom-0 right-0 w-64 h-64 opacity-15 pointer-events-none"
          style={{ background: "var(--blush)" }} />
        <div className="relative max-w-xl mx-auto">
          <span className="text-5xl block mb-6">🌱</span>
          <h2 className="font-display font-medium mb-5 leading-tight"
            style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)", color: "var(--cream)" }}>
            Your Body Isn&apos;t a Problem<br />
            <em style={{ color: "var(--blush)" }}>to Fix.</em>
          </h2>
          <p className="text-lg leading-relaxed mb-10"
            style={{ color: "rgba(250,247,242,0.65)", maxWidth: "44ch", margin: "0 auto 2.5rem" }}>
            It&apos;s a home to build. Book your free 30-min intro call and let&apos;s start from exactly where you are.
          </p>
          <a href={siteConfig.applyUrl} target="_blank" rel="noopener noreferrer"
            className="btn-soft inline-flex items-center gap-2 px-9 py-4 rounded-full font-semibold text-lg"
            style={{ background: "var(--terra)", color: "#fff" }}>
            Book My Free Intro Call →
          </a>
          <p className="mt-5 text-sm" style={{ color: "rgba(250,247,242,0.35)" }}>
            Free · 30 minutes · No commitment · Kind approach guaranteed
          </p>
        </div>
      </section>
    </>
  );
}
