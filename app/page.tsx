import { siteConfig } from "@/lib/content";
import CTAButton from "@/components/CTAButton";
import Link from "next/link";

export default function HomePage() {
  const { hero, painPoints, transformation, stats, steps, testimonials, offers } = siteConfig;

  return (
    <>
      {/* ═══════════════════════════════════════════════
          HERO — Organic, warm, human
      ═══════════════════════════════════════════════ */}
      <section
        className="relative min-h-[92vh] flex items-center overflow-hidden px-5 py-24"
        style={{ background: "var(--moss)" }}
      >
        {/* Organic background shapes */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="petal animate-float absolute -top-24 -right-24 w-96 h-96"
            style={{ background: "var(--olive)", opacity: 0.25 }} />
          <div className="petal2 absolute bottom-0 -left-20 w-72 h-72"
            style={{ background: "var(--bark)", opacity: 0.2 }} />
          <div className="petal3 animate-float absolute top-1/3 right-1/4 w-40 h-40"
            style={{ background: "var(--blush)", opacity: 0.12 }} />
          {/* Subtle dot grid */}
          <div className="absolute inset-0 opacity-5" style={{
            backgroundImage: "radial-gradient(circle, rgba(250,247,242,0.8) 1px, transparent 1px)",
            backgroundSize: "32px 32px"
          }} />
        </div>

        <div className="relative max-w-5xl mx-auto w-full grid md:grid-cols-2 gap-14 items-center">
          {/* Left — copy */}
          <div>
            {/* Badge */}
            <div className="animate-fade-up inline-flex items-center gap-2 px-4 py-2 rounded-full mb-8 text-xs font-semibold"
              style={{ background: "rgba(232,196,176,0.15)", border: "1px solid rgba(232,196,176,0.3)", color: "var(--blush)" }}>
              <span className="w-1.5 h-1.5 rounded-full animate-pulse-s" style={{ background: "var(--blush)" }} />
              {hero.badge}
            </div>

            {/* Eyebrow */}
            <p className="animate-fade-up d1 tag mb-4" style={{ color: "rgba(250,247,242,0.45)" }}>
              {hero.eyebrow}
            </p>

            {/* Headline */}
            <h1 className="animate-fade-up d2 font-display leading-[1.1] mb-6"
              style={{ fontSize: "clamp(2.8rem, 6vw, 5rem)", color: "var(--cream)" }}>
              {hero.headline}{" "}
              <em style={{ color: "var(--blush)" }}>{hero.headlineAccent}</em>
            </h1>

            <p className="animate-fade-up d3 text-base md:text-lg leading-relaxed mb-10"
              style={{ color: "rgba(250,247,242,0.65)", maxWidth: "44ch" }}>
              {hero.subheadline}
            </p>

            <div className="animate-fade-up d4 flex flex-col sm:flex-row gap-4 mb-10">
              <CTAButton size="lg" />
              <Link href={hero.secondaryUrl}
                className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full font-semibold text-base transition-all"
                style={{ color: "rgba(250,247,242,0.65)", border: "2px solid rgba(250,247,242,0.18)" }}>
                {hero.secondaryCta}
              </Link>
            </div>

            {/* Mini stats */}
            <div className="animate-fade-up d5 flex gap-6 flex-wrap">
              {stats.slice(0,3).map((s, i) => (
                <div key={i}>
                  <p className="font-display text-2xl font-medium" style={{ color: "var(--blush)" }}>{s.number}</p>
                  <p className="text-xs mt-0.5" style={{ color: "rgba(250,247,242,0.4)" }}>{s.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right — floating cards */}
          <div className="hidden md:flex flex-col gap-5 animate-fade-up d6">
            {/* Featured testimonial */}
            <div className="rounded-3xl p-7 relative overflow-hidden"
              style={{ background: "rgba(250,247,242,0.07)", border: "1px solid rgba(250,247,242,0.12)", backdropFilter: "blur(8px)" }}>
              <div className="quote-mark" aria-hidden>&ldquo;</div>
              <p className="font-display text-lg italic leading-relaxed pt-8 mb-5"
                style={{ color: "rgba(250,247,242,0.85)" }}>
                For the first time in my life I&apos;ve moved consistently for 4 months — and I actually feel good about myself.
              </p>
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-semibold"
                  style={{ background: "var(--terra)", color: "#fff" }}>SO</div>
                <div>
                  <p className="text-sm font-semibold" style={{ color: "var(--cream)" }}>Seren O.</p>
                  <p className="text-xs" style={{ color: "rgba(250,247,242,0.4)" }}>Age 23 · Nairobi</p>
                </div>
              </div>
            </div>

            {/* Value props */}
            {["No meal plans or restriction", "20–45 min workouts, anywhere", "Anti-diet culture approach"].map((v, i) => (
              <div key={i} className="flex items-center gap-3 px-5 py-3.5 rounded-2xl"
                style={{ background: "rgba(250,247,242,0.05)", border: "1px solid rgba(250,247,242,0.1)" }}>
                <span style={{ color: "var(--sage-pale)" }}>✓</span>
                <span className="text-sm" style={{ color: "rgba(250,247,242,0.7)" }}>{v}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════
          PAIN POINTS — Gentle recognition, not shame
      ═══════════════════════════════════════════════ */}
      <section className="py-24 px-5" style={{ background: "var(--fog)" }}>
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <p className="tag mb-4" style={{ color: "var(--terra)" }}>You&apos;re Not Alone</p>
            <h2 className="font-display leading-tight"
              style={{ fontSize: "clamp(2rem, 4vw, 3rem)", color: "var(--moss)" }}>
              Does Any of This Sound Familiar?
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 gap-5 mb-10">
            {painPoints.map((p, i) => (
              <div key={i} className="card-soft rounded-2xl p-7"
                style={{ background: "var(--white)", border: "1px solid rgba(45,59,45,0.07)" }}>
                <span className="text-3xl mb-4 block">{p.icon}</span>
                <h3 className="font-semibold text-base mb-2" style={{ color: "var(--moss)" }}>{p.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: "rgba(45,59,45,0.6)" }}>{p.desc}</p>
              </div>
            ))}
          </div>

          {/* Reframe statement */}
          <div className="rounded-3xl px-8 py-8 text-center"
            style={{ background: "var(--sage-pale)", border: "1px solid rgba(124,140,94,0.2)" }}>
            <p className="font-display text-xl md:text-2xl italic" style={{ color: "var(--moss)" }}>
              None of this means you&apos;re lazy or broken. It means the approach hasn&apos;t been right for you yet.{" "}
              <span style={{ color: "var(--terra)" }}>That&apos;s what we change.</span>
            </p>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════
          FREE OFFER — Lead magnet
      ═══════════════════════════════════════════════ */}
      <section className="py-20 px-5" style={{ background: "var(--olive)" }} id="free">
        <div className="max-w-3xl mx-auto text-center">
          <p className="tag mb-4" style={{ color: "rgba(250,247,242,0.6)" }}>Free Resource</p>
          <h2 className="font-display font-medium mb-4 leading-tight"
            style={{ fontSize: "clamp(1.8rem, 4vw, 2.8rem)", color: "var(--cream)" }}>
            {offers[0].name}
          </h2>
          <p className="text-base leading-relaxed mb-8"
            style={{ color: "rgba(250,247,242,0.75)", maxWidth: "46ch", margin: "0 auto 2rem" }}>
            {offers[0].desc}
          </p>
          <a href={offers[0].ctaUrl}
            className="btn-soft inline-flex items-center gap-2 px-8 py-4 rounded-full font-semibold text-base"
            style={{ background: "var(--cream)", color: "var(--moss)" }}>
            {offers[0].cta} →
          </a>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════
          TRANSFORMATION — Before & After (kind framing)
      ═══════════════════════════════════════════════ */}
      <section className="py-24 px-5" style={{ background: "var(--cream)" }}>
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <p className="tag mb-4" style={{ color: "var(--olive)" }}>The Shift</p>
            <h2 className="font-display leading-tight"
              style={{ fontSize: "clamp(2rem, 4vw, 3rem)", color: "var(--moss)" }}>
              From Surviving Fitness<br />
              <em style={{ color: "var(--terra)" }}>to Actually Enjoying It</em>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Before */}
            <div className="rounded-3xl p-8"
              style={{ background: "var(--fog)", border: "1px solid rgba(45,59,45,0.08)" }}>
              <p className="tag mb-6" style={{ color: "rgba(45,59,45,0.4)" }}>Where you might be now…</p>
              <ul className="space-y-4">
                {transformation.before.map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="shrink-0 mt-0.5 text-base" style={{ color: "rgba(45,59,45,0.3)" }}>✗</span>
                    <span className="text-sm leading-relaxed" style={{ color: "rgba(45,59,45,0.65)" }}>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* After */}
            <div className="rounded-3xl p-8 relative overflow-hidden"
              style={{ background: "var(--moss)" }}>
              <div className="petal absolute -top-10 -right-10 w-48 h-48 opacity-20"
                style={{ background: "var(--blush)" }} />
              <p className="tag mb-6 relative" style={{ color: "rgba(250,247,242,0.45)" }}>After working together…</p>
              <ul className="space-y-4 relative">
                {transformation.after.map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="shrink-0 mt-0.5 text-base" style={{ color: "var(--sage-pale)" }}>✓</span>
                    <span className="text-sm leading-relaxed" style={{ color: "rgba(250,247,242,0.8)" }}>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════
          HOW IT WORKS
      ═══════════════════════════════════════════════ */}
      <section className="py-24 px-5" style={{ background: "var(--fog)" }}>
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <p className="tag mb-4" style={{ color: "var(--olive)" }}>The Process</p>
            <h2 className="font-display leading-tight"
              style={{ fontSize: "clamp(2rem, 4vw, 3rem)", color: "var(--moss)" }}>
              Simple. Sustainable. Yours.
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-5">
            {steps.map((step, i) => (
              <div key={i} className="card-soft rounded-2xl p-6"
                style={{ background: "var(--white)", border: "1px solid rgba(45,59,45,0.07)" }}>
                <p className="font-display text-4xl mb-4"
                  style={{ color: "var(--blush)", opacity: 0.6, lineHeight: 1 }}>
                  {step.no}
                </p>
                <h3 className="font-semibold text-sm mb-2" style={{ color: "var(--moss)" }}>{step.title}</h3>
                <p className="text-xs leading-relaxed" style={{ color: "rgba(45,59,45,0.55)" }}>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════
          TESTIMONIALS
      ═══════════════════════════════════════════════ */}
      <section className="py-24 px-5" style={{ background: "var(--cream)" }}>
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <p className="tag mb-4" style={{ color: "var(--terra)" }}>Real Stories</p>
            <h2 className="font-display leading-tight"
              style={{ fontSize: "clamp(2rem, 4vw, 3rem)", color: "var(--moss)" }}>
              They Did the Work.<br />
              <em style={{ color: "var(--terra)" }}>Here&apos;s What Changed.</em>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <div key={i} className="card-soft rounded-3xl p-7 flex flex-col"
                style={{ background: "var(--white)", border: "1px solid rgba(45,59,45,0.07)" }}>
                <span className="text-3xl mb-4">{t.emoji}</span>

                {/* Result badge */}
                <div className="inline-block px-3 py-1.5 rounded-full text-xs font-semibold mb-5 self-start"
                  style={{ background: "rgba(200,213,181,0.4)", color: "var(--moss)" }}>
                  {t.result}
                </div>

                <p className="font-display text-lg italic leading-relaxed flex-1 mb-6"
                  style={{ color: "rgba(45,59,45,0.75)" }}>
                  &ldquo;{t.quote}&rdquo;
                </p>

                <div className="pt-5 flex items-center gap-3"
                  style={{ borderTop: "1px solid rgba(45,59,45,0.08)" }}>
                  <div className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-semibold"
                    style={{ background: "var(--terra)", color: "#fff" }}>
                    {t.name.split(" ").map((n: string) => n[0]).join("").slice(0,2)}
                  </div>
                  <div>
                    <p className="text-sm font-semibold" style={{ color: "var(--moss)" }}>{t.name}</p>
                    <p className="text-xs" style={{ color: "rgba(45,59,45,0.45)" }}>Age {t.age} · {t.location}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════
          FINAL CTA — Warm and inviting
      ═══════════════════════════════════════════════ */}
      <section className="py-28 px-5 relative overflow-hidden" style={{ background: "var(--blush)" }}>
        <div className="petal absolute top-0 right-0 w-80 h-80 opacity-25 pointer-events-none"
          style={{ background: "var(--terra)" }} />
        <div className="petal2 absolute bottom-0 left-0 w-64 h-64 opacity-15 pointer-events-none"
          style={{ background: "var(--sand)" }} />

        <div className="relative max-w-2xl mx-auto text-center">
          <span className="text-5xl block mb-6">🌿</span>
          <h2 className="font-display font-medium mb-5 leading-tight"
            style={{ fontSize: "clamp(2rem, 4vw, 3.2rem)", color: "var(--moss)" }}>
            Ready to Move in a Way<br />
            <em style={{ color: "var(--terra)" }}>That Actually Feels Good?</em>
          </h2>
          <p className="text-lg leading-relaxed mb-10"
            style={{ color: "rgba(45,59,45,0.65)", maxWidth: "44ch", margin: "0 auto 2.5rem" }}>
            Your free intro call is a no-pressure conversation about where you are and what you want. Nothing to buy, nothing to commit to.
          </p>
          <CTAButton size="lg" />
          <p className="mt-5 text-sm" style={{ color: "rgba(45,59,45,0.45)" }}>
            30 minutes · Free · No commitment · Kind approach guaranteed
          </p>
        </div>
      </section>
    </>
  );
}
