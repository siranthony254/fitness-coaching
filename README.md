# Fitness & Body Transformation Coaching Website

Soft, healing Next.js 14 site for a Fitness Coach targeting young adults (18–28).
Anti-diet culture positioning. Converts Instagram followers → free intro call bookings.

## 🚀 Quick Start

```bash
npm install
npm run dev
```
Open [http://localhost:3000](http://localhost:3000)

## ✏️ Update Content

Everything lives in one file:
```
lib/content.ts
```
Change your name, bio, testimonials, program details, FAQs, and all links there.

## 📁 File Structure

```
fitness-coaching/
├── app/
│   ├── layout.tsx          # Navbar + Footer + SEO
│   ├── globals.css         # Styles, animations, brand tokens
│   ├── page.tsx            # Home — hero, pain, transformation, CTA
│   ├── about/page.tsx      # About — story, credentials, values
│   └── services/page.tsx   # Programs — offer tiers, FAQ, CTA
├── components/
│   ├── Navbar.tsx          # Sticky mobile nav with leaf mark
│   ├── Footer.tsx          # Moss-dark footer
│   └── CTAButton.tsx       # Reusable button (4 variants)
└── lib/
    └── content.ts          # ← ALL content lives here
```

## 🎨 Brand Palette

| Token      | Hex       | Used For                        |
|------------|-----------|---------------------------------|
| Cream      | `#FAF7F2` | Page backgrounds                |
| Moss       | `#2D3B2D` | Dark sections, body text        |
| Olive      | `#7C8C5E` | Accents, free offer bg          |
| Blush      | `#E8C4B0` | Hero accents, CTA sections      |
| Terra      | `#C17F5E` | Primary buttons, highlights     |
| Fog        | `#EDE8E0` | Alternate section backgrounds   |
| Sage Pale  | `#C8D5B5` | Success indicators, badges      |

## 🚀 Deploy Free (Vercel)

1. Push to GitHub
2. [vercel.com](https://vercel.com) → New Project → Import
3. Click Deploy — live in ~90 seconds

## 🔗 Update These in `lib/content.ts`

```ts
applyUrl:  "https://calendly.com/yourlink",
instagram: "https://instagram.com/yourhandle",
tiktok:    "https://tiktok.com/@yourhandle",
email:     "hello@yoursite.com",
```

---
Soft. Healing. Built to convert the right people. 🌿
