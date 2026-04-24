// ============================================================
// SITE CONTENT — Edit this file to update your website
// ============================================================

export const siteConfig = {
  // ── Coach Info ──────────────────────────────────────────
  coachName: "Nadia Waweru",
  coachTitle: "Fitness & Body Transformation Coach",
  coachTagline: "Move With Your Body, Not Against It",

  coachBio: [
    "I grew up believing fitness was about earning food and punishing your body. I spent years doing workouts I hated, eating plans that made me miserable, and still feeling like I was failing. The gym felt like a place of shame, not strength.",
    "Everything shifted when I stopped trying to fix my body and started learning to work with it. I discovered that consistency beats intensity, that rest is training, and that the real transformation happens when you stop fighting yourself.",
    "Now I coach young adults — especially those who've been hurt by diet culture — to build genuine strength, feel at home in their bodies, and actually enjoy the process. Not because they hate how they look, but because they love how they feel.",
  ],

  coachMission:
    "To help young adults build bodies they're proud of — through movement that feels good, habits that stick, and a mindset that's kind.",

  coachCredentials: [
    "Certified Personal Trainer (ACE)",
    "Nutrition & Behaviour Change Coach",
    "Body Neutrality & Intuitive Movement Practitioner",
    "Coached 200+ young adults aged 18–28",
  ],

  // ── Hero ────────────────────────────────────────────────
  hero: {
    eyebrow: "Fitness Coaching for Real Life",
    headline: "Build a Body",
    headlineAccent: "You Actually Love Living In.",
    subheadline:
      "Gentle, consistent fitness coaching for young adults who are tired of extreme routines, crash diets, and feeling worse about themselves after every workout.",
    cta: "Book a Free Intro Call",
    ctaUrl: "https://calendly.com/yourlink",
    secondaryCta: "How it works",
    secondaryUrl: "/services",
    badge: "Open for New Clients",
  },

  // ── Pain Points ─────────────────────────────────────────
  painPoints: [
    {
      icon: "😔",
      title: "You've tried and quit before",
      desc: "Started strong, burned out fast. The cycle is exhausting — and it's not a willpower problem.",
    },
    {
      icon: "🥗",
      title: "Diets leave you feeling worse",
      desc: "Restriction, guilt, obsession with food. You're tired of plans that shrink you instead of strengthen you.",
    },
    {
      icon: "📱",
      title: "Social media fitness is overwhelming",
      desc: "Everyone seems to know what they're doing. You don't know where to start — or what to actually trust.",
    },
    {
      icon: "⏰",
      title: "Your schedule doesn't allow for 2-hour workouts",
      desc: "Between uni, work, and life — you need something that actually fits, not a routine built for someone with nothing else going on.",
    },
  ],

  // ── Offer Hierarchy ─────────────────────────────────────
  offers: [
    {
      tier: "Free",
      name: "The 7-Day Movement Reset",
      desc: "A gentle 7-day plan to rebuild your relationship with movement — 20 minutes a day, no equipment, no guilt.",
      cta: "Get Free Plan",
      ctaUrl: "#free",
      highlight: false,
      duration: null,
      includes: null,
    },
    {
      tier: "8-Week",
      name: "Body Foundation",
      desc: "For beginners or anyone starting over. We build the habits, movement patterns, and mindset for lasting change.",
      includes: [
        "8 x 45-min personalised training plans",
        "Flexible nutrition guidance (no meal plans)",
        "Weekly check-in calls",
        "Movement library & form guides",
        "WhatsApp support",
      ],
      cta: "Apply Now",
      ctaUrl: "https://calendly.com/yourlink",
      highlight: false,
      duration: "8 weeks",
    },
    {
      tier: "16-Week",
      name: "Full Transformation",
      desc: "The complete programme — for those ready to go deep, build real strength, and change their relationship with their body for good.",
      includes: [
        "16 x fully personalised training plans",
        "Nutrition & habit coaching",
        "Bi-weekly 1:1 video calls",
        "Body composition tracking",
        "Mindset & self-compassion tools",
        "Community group access",
        "Lifetime programme access",
      ],
      cta: "Apply Now",
      ctaUrl: "https://calendly.com/yourlink",
      highlight: true,
      duration: "16 weeks",
    },
  ],

  // ── Transformation ──────────────────────────────────────
  transformation: {
    before: [
      "Starting a new routine every Monday, giving up by Wednesday",
      "Eating 'perfectly' until you snap and feel like a failure",
      "Avoiding mirrors, photos, and anything that makes you think about your body",
      "Working out to punish yourself for what you ate",
    ],
    after: [
      "Moving consistently — not because you have to, but because you want to",
      "Eating in a way that feels good and sustainable, not restrictive",
      "Feeling genuinely proud and comfortable in your body",
      "Using exercise as self-care, not self-punishment",
    ],
  },

  // ── Stats ───────────────────────────────────────────────
  stats: [
    { number: "200+", label: "Young adults coached" },
    { number: "94%", label: "Still active at 12 weeks" },
    { number: "8–16", label: "Weeks to real results" },
    { number: "4.9★", label: "Average client rating" },
  ],

  // ── How It Works ────────────────────────────────────────
  steps: [
    { no: "01", title: "Free Intro Call", desc: "A relaxed 30-min chat to understand where you are, what's not working, and what you actually want." },
    { no: "02", title: "Your Custom Plan", desc: "We build a programme around your life — your schedule, your preferences, your starting point." },
    { no: "03", title: "Consistent Progress", desc: "Weekly plans, check-ins, and support to keep you moving forward without burning out." },
    { no: "04", title: "Lasting Change", desc: "You leave with habits, knowledge, and a relationship with your body that doesn't need a coach to maintain." },
  ],

  // ── Testimonials ────────────────────────────────────────
  testimonials: [
    {
      quote: "I've tried every diet and quit every gym. For the first time in my life I've moved consistently for 4 months — and I actually feel good about myself. This is different.",
      name: "Seren O.",
      age: "23",
      location: "Nairobi",
      result: "4 months consistent movement",
      emoji: "🌿",
    },
    {
      quote: "Nadia didn't give me a meal plan or tell me what I couldn't eat. She helped me understand my body. I've lost 9kg but more importantly I stopped hating myself.",
      name: "Temi A.",
      age: "26",
      location: "Lagos",
      result: "9kg lost, mindset transformed",
      emoji: "🌸",
    },
    {
      quote: "As a 20-year-old guy who thought fitness coaching was just for girls or gym bros, this was exactly what I needed. Practical, no pressure, and actually fun.",
      name: "Kwame D.",
      age: "20",
      location: "Accra",
      result: "Built first consistent gym habit",
      emoji: "💫",
    },
  ],

  // ── FAQ ─────────────────────────────────────────────────
  faqs: [
    {
      q: "I'm a complete beginner. Is this for me?",
      a: "Yes — beginners are actually my favourite clients. We start from scratch with no judgement, build good foundations, and make sure you understand what you're doing and why.",
    },
    {
      q: "Do I need a gym membership?",
      a: "No. Your plan can be fully home-based, gym-based, or a mix. We work with what you have access to.",
    },
    {
      q: "I've failed at fitness before. How is this different?",
      a: "Most programmes fail people because they're not built for real life. We start with what you can actually do consistently — not what you could do if everything was perfect.",
    },
    {
      q: "Will you give me a strict meal plan?",
      a: "No. I use flexible nutrition principles, not meal plans. You learn how to eat in a way that supports your goals without restriction or guilt.",
    },
  ],

  // ── Social / Contact ────────────────────────────────────
  instagram: "https://instagram.com/yourhandle",
  tiktok: "https://tiktok.com/@yourhandle",
  applyUrl: "https://calendly.com/yourlink",
  email: "hello@nadiacoaches.com",
};
