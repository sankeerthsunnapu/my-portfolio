# Sankeerth Sunnapu — Portfolio

> Personal portfolio website for **Sankeerth Sunnapu**, AI/ML Engineer & Data Scientist.
> Built with **Next.js 14 (App Router)**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**.

Live: [sankeerth-sunnapu.vercel.app](https://sankeerth-sunnapu.vercel.app)

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Animations | Framer Motion |
| Deployment | Vercel |

---

## Features

- **Dark mode** with premium glassmorphism design
- **Animated grid background** with floating orbs
- **Typewriter hero** with dynamic role cycling
- **Project filter tabs** (All / ML-AI / Data / Backend)
- **Smooth Framer Motion** entry animations for every section
- **Loading screen** with branded animation
- **SEO optimized** (OpenGraph, Twitter cards, metadata)
- **Fully responsive** (mobile, tablet, desktop)
- **Sticky glassmorphism navbar** with active section tracking
- Custom gradient text, skill progress bars, timeline experience section

---

## Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout + metadata + fonts
│   ├── page.tsx            # Main page (all sections assembled)
│   └── globals.css         # Global styles, CSS vars, animations
├── components/
│   ├── ui/
│   │   ├── Button.tsx
│   │   ├── Badge.tsx
│   │   ├── Card.tsx
│   │   └── SectionHeading.tsx
│   ├── layout/
│   │   ├── Navbar.tsx
│   │   └── Footer.tsx
│   ├── sections/
│   │   ├── Hero.tsx
│   │   ├── About.tsx
│   │   ├── FeaturedWork.tsx
│   │   ├── Skills.tsx
│   │   ├── Projects.tsx
│   │   ├── Experience.tsx
│   │   ├── Education.tsx
│   │   ├── Certifications.tsx
│   │   └── Contact.tsx
│   ├── AnimatedBackground.tsx
│   └── LoadingScreen.tsx
├── data/
│   ├── projects.ts
│   ├── skills.ts
│   ├── experience.ts
│   └── personal.ts
├── types/
│   └── index.ts
└── lib/
    └── utils.ts
```

---

## Getting Started

### Prerequisites

- **Node.js** v18 or newer
- **npm** (comes with Node.js)

### Run Locally

```bash
# 1. Clone or open the portfolio folder
cd path/to/portfolio

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm run start
```

---

## Add Your Resume

Place your PDF resume at:
```
public/resume.pdf
```

The "Download Resume" button in the navbar and hero will automatically serve it.

---

## Customization

All personal content is centralized in the `src/data/` folder:

| File | Contents |
|---|---|
| `personal.ts` | Name, email, phone, about text, stats |
| `projects.ts` | Project cards, tags, metrics, links |
| `skills.ts` | Skill groups and proficiency levels |
| `experience.ts` | Work experience, education, certifications |

---

## Deploy on Vercel (Free)

### Option 1: Vercel CLI

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy (follow prompts)
vercel

# Or deploy to production directly
vercel --prod
```

### Option 2: Vercel Dashboard (Recommended)

1. Push your code to a **GitHub repository**
2. Go to [vercel.com](https://vercel.com) and sign in
3. Click **"Add New Project"**
4. Import your GitHub repository
5. Vercel auto-detects Next.js — no configuration needed
6. Click **"Deploy"**

Your site will be live at `https://your-username.vercel.app`.

### Custom Domain (Optional)

In Vercel dashboard → Project Settings → Domains → Add your custom domain.

---

## Environment Variables

No environment variables are required for the base portfolio. If you add a contact form backend later, add:

```bash
# .env.local (never commit this file)
NEXT_PUBLIC_EMAILJS_SERVICE_ID=...
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=...
```

---

## License

MIT — free to use and modify for personal portfolio purposes.

---

*Built by Sankeerth Sunnapu · AI/ML Engineer · Hyderabad, India*
