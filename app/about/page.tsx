import { siteConfig } from "@/lib/content";
import CTAButton from "@/components/CTAButton";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: `About ${siteConfig.coachName} | ${siteConfig.coachTitle}`,
  description: "From toxic fitness culture to body-positive coaching. The real story.",
};

export default function AboutPage() {
  const { coachName, coachBio, coachMission, coachCredentials } = siteConfig;

  return (
    <>
      {/* ── HERO ─────────────────────────────────────────── */}
      <section className="relative py-28 px-5 overflow-hidden" style={{ background: "var(--moss)" }}>
        <div className="petal absolute -top-20 -right-20 w-80 h-80 opacity-20 pointer-events-none"
          style={{ background: "var(--olive)" }} />
        <div className="petal2 absolute bottom-0 left-0 w-64 h-64 opacity-15 pointer-events-none"
          style={{ background: "var(--bark)" }} />

        <div className="relative max-w-3xl mx-auto text-center">
          <p className="tag mb-5" style={{ color: "rgba(250,247,242,0.4)" }}>My Story</p>
          <h1 className="font-display font-medium leading-tight mb-6"
            style={{ fontSize: "clamp(2.5rem, 6vw, 4.5rem)", color: "var(--cream)" }}>
            I Used to Fight<br />
            <em style={{ color: "var(--blush)" }}>My Body Too.</em>
          </h1>
          <p className="text-base leading-relaxed"
            style={{ color: "rgba(250,247,242,0.6)", maxWidth: "48ch", margin: "0 auto" }}>
            The work I do came from going through the same patterns you might be in right now — and finding a way out that didn&apos;t require punishing myself.
          </p>
        </div>
      </section>

      {/* ── STORY ─────────────────────────────────────────── */}
      <section className="py-24 px-5" style={{ background: "var(--cream)" }}>
        <div className="max-w-3xl mx-auto">
          <div className="space-y-0 mb-16">
            {coachBio.map((para: string, i: number) => (
              <div key={i} className="flex gap-8">
                <div className="flex flex-col items-center shrink-0">
                  <div className="w-3 h-3 rounded-full shrink-0 mt-2"
                    style={{ background: "var(--terra)" }} />
                  {i < coachBio.length - 1 && (
                    <div className="w-px flex-1 my-2" style={{ background: "rgba(45,59,45,0.12)" }} />
                  )}
                </div>
                <p className="text-base md:text-lg leading-relaxed pb-10"
                  style={{ color: "rgba(45,59,45,0.7)" }}>
                  {para}
                </p>
              </div>
            ))}
          </div>

          {/* Mission */}
          <div className="rounded-3xl p-10 relative overflow-hidden" style={{ background: "var(--moss)" }}>
            <div className="petal absolute -top-8 -right-8 w-40 h-40 opacity-20"
              style={{ background: "var(--terra)" }} />
            <p className="tag mb-5 relative" style={{ color: "rgba(250,247,242,0.4)" }}>My Mission</p>
            <p className="font-display text-2xl md:text-3xl italic leading-snug relative"
              style={{ color: "var(--cream)" }}>
              &ldquo;{coachMission}&rdquo;
            </p>
          </div>
        </div>
      </section>

      {/* ── CREDENTIALS ─────────────────────────────────── */}
      <section className="py-16 px-5" style={{ background: "var(--fog)" }}>
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-10 items-center">
          <div>
            <p className="tag mb-4" style={{ color: "var(--olive)" }}>Training & Background</p>
            <h2 className="font-display font-medium mb-8 leading-tight"
              style={{ fontSize: "clamp(1.8rem,4vw,2.8rem)", color: "var(--moss)" }}>
              Built on Evidence.<br />Grounded in Empathy.
            </h2>
            <ul className="space-y-4">
              {coachCredentials.map((c: string, i: number) => (
                <li key={i} className="flex items-start gap-3">
                  <span style={{ color: "var(--olive)" }} className="mt-0.5 shrink-0">✓</span>
                  <span className="text-sm leading-relaxed" style={{ color: "rgba(45,59,45,0.7)" }}>{c}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-4">
            {[
              { icon: "🌱", text: "I don't believe in punishing your body to transform it. Sustainable change comes from working with yourself, not against yourself." },
              { icon: "💬", text: "Every client gets a programme built around their real life — not some ideal version of it." },
            ].map((q, i) => (
              <div key={i} className="card-soft rounded-2xl p-7"
                style={{ background: "var(--white)", border: "1px solid rgba(45,59,45,0.07)" }}>
                <span className="text-2xl mb-4 block">{q.icon}</span>
                <p className="font-display text-lg italic leading-relaxed"
                  style={{ color: "rgba(45,59,45,0.75)" }}>
                  &ldquo;{q.text}&rdquo;
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── VALUES ──────────────────────────────────────── */}
      <section className="py-24 px-5" style={{ background: "var(--cream)" }}>
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <p className="tag mb-4" style={{ color: "var(--terra)" }}>What I Believe</p>
            <h2 className="font-display font-medium"
              style={{ fontSize: "clamp(1.8rem,4vw,2.8rem)", color: "var(--moss)" }}>
              The Principles Behind the Coaching
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-5">
            {[
              { icon: "🐢", title: "Slow wins", desc: "Sustainable beats intense every time. I'd rather you move gently for 2 years than grind for 2 months and quit." },
              { icon: "🧠", title: "Mindset first", desc: "Your relationship with your body matters more than any workout. We work on both." },
              { icon: "🎯", title: "Progress, not perfection", desc: "Missed a workout? Life happened. We don't shame, we adapt and keep going." },
            ].map((v, i) => (
              <div key={i} className="card-soft rounded-2xl p-7 text-center"
                style={{ background: "var(--fog)", border: "1px solid rgba(45,59,45,0.07)" }}>
                <span className="text-4xl mb-5 block">{v.icon}</span>
                <h3 className="font-semibold mb-2" style={{ color: "var(--moss)" }}>{v.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: "rgba(45,59,45,0.55)" }}>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHO IT'S FOR / NOT FOR ──────────────────────── */}
      <section className="py-20 px-5" style={{ background: "var(--sage-pale)" }}>
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-6">
          <div className="rounded-2xl p-8"
            style={{ background: "rgba(255,255,255,0.5)", border: "1px solid rgba(45,59,45,0.12)" }}>
            <h3 className="font-display text-2xl mb-6" style={{ color: "var(--moss)" }}>✅ This is for you if…</h3>
            <ul className="space-y-3">
              {["You&apos;re 18–28 and want to build sustainable fitness habits",
                "You&apos;ve tried and quit before and want something that actually sticks",
                "You want to feel strong and energetic, not just look different",
                "You&apos;re open to a kinder, more patient approach to your body",
              ].map((item, i) => (
                <li key={i} className="flex gap-3 text-sm leading-relaxed" style={{ color: "rgba(45,59,45,0.75)" }}>
                  <span style={{ color: "var(--olive)" }} className="shrink-0">✓</span>
                  <span dangerouslySetInnerHTML={{__html: item}} />
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl p-8"
            style={{ background: "rgba(45,59,45,0.05)", border: "1px solid rgba(45,59,45,0.1)" }}>
            <h3 className="font-display text-2xl mb-6" style={{ color: "var(--moss)" }}>❌ This isn&apos;t for you if…</h3>
            <ul className="space-y-3">
              {["You want a quick 30-day transformation promise",
                "You&apos;re looking for extreme restriction or crash diets",
                "You want someone to push you past your limits every session",
              ].map((item, i) => (
                <li key={i} className="flex gap-3 text-sm leading-relaxed" style={{ color: "rgba(45,59,45,0.55)" }}>
                  <span style={{ color: "var(--terra)" }} className="shrink-0">✗</span>
                  <span dangerouslySetInnerHTML={{__html: item}} />
                </li>
              ))}
            </ul>
            <p className="text-xs mt-5 leading-relaxed" style={{ color: "rgba(45,59,45,0.4)" }}>
              If you want real, lasting change with a coach who actually cares — you&apos;re in the right place.
            </p>
          </div>
        </div>
      </section>

      {/* ── CTA ─────────────────────────────────────────── */}
      <section className="py-24 px-5 text-center" style={{ background: "var(--moss)" }}>
        <div className="max-w-xl mx-auto">
          <span className="text-4xl block mb-6">🌿</span>
          <h2 className="font-display font-medium mb-5 leading-tight"
            style={{ fontSize: "clamp(1.8rem, 4vw, 2.8rem)", color: "var(--cream)" }}>
            If this feels like home,<br />
            <em style={{ color: "var(--blush)" }}>let&apos;s talk.</em>
          </h2>
          <p className="mb-10 leading-relaxed"
            style={{ color: "rgba(250,247,242,0.6)", maxWidth: "44ch", margin: "0 auto 2.5rem" }}>
            Book a free 30-minute intro call. We&apos;ll talk about where you are, what you want, and whether working together makes sense — no pressure either way.
          </p>
          <CTAButton size="lg" variant="ghost" />
          <p className="mt-5 text-xs" style={{ color: "rgba(250,247,242,0.3)" }}>
            30 minutes · Free · Completely no-pressure
          </p>
        </div>
      </section>
    </>
  );
}
