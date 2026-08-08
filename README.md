# ABTalks — Landing Page

Landing page only (hackathon Day 1 scope). No dashboard, no day page, no backend, no database — just the marketing front page.

## Stack
- Next.js 14 (App Router) + TypeScript
- Tailwind CSS (dark mode by default, mobile-first from 390px up)
- lucide-react for icons

## Structure
```
app/
  layout.tsx           -> fonts + metadata
  page.tsx              -> landing page, composes all marketing sections
  globals.css            -> tokens, glass/card/button utility classes
  dashboard/
    page.tsx              -> Student Dashboard route (/dashboard)
components/
  Navbar.tsx
  Hero.tsx
  Features.tsx
  HowItWorks.tsx
  Stats.tsx
  Testimonials.tsx
  Footer.tsx
  ui/
    Button.tsx
    SectionHeading.tsx
    FeatureCard.tsx
    StreakGrid.tsx        -> signature 60-cell commit-streak graphic, reused in Hero
  dashboard/
    types.ts                -> shared TS types (models zero-streak / missed-day / empty states)
    mockData.ts               -> realistic mock data for the active-student demo
    DashboardHeader.tsx        -> branding + "Dashboard" indicator + mock profile avatar
    StreakCard.tsx              -> current streak counter + motivating message
    StreakStrip.tsx               -> 14-day visual streak indicator
    TodayChallengeCard.tsx          -> today's task, difficulty, time, Start Challenge CTA
    ChallengeProgressCard.tsx        -> X/60 progress bar + percentage
    ChallengeGrid.tsx                  -> 60-cell visual calendar grid
    OverallCompletionCard.tsx           -> completed / remaining / % stats
    StandingCard.tsx                     -> percentile ranking + achievement badges
    RecentActivityCard.tsx                -> recent day/GitHub/LinkedIn activity feed
```

## Routes
- `/` — Landing page
- `/dashboard` — Student Dashboard (mock data, no auth)

## Run locally
```bash
npm install
npm run dev
```
Then open http://localhost:3000.

## Design notes
- Signature visual: a 60-cell "commit streak" grid (`StreakGrid.tsx`) styled like a heatmap, echoing the actual GitHub contribution graph students will be pushing to.
- "How It Works" is framed as four git commands (`abtalks init`, `git commit`, `git push --share`, `echo $STATUS`) since the real workflow is genuinely sequential and git-native.
- Palette: ink black background, violet primary accent, mint for "committed" states, amber for streak/fire moments.
- Type: Space Grotesk (display), Inter (body), JetBrains Mono (data/terminal bits).
