# ABTalks

ABTalks is a student-focused platform designed around a 60-day coding challenge. Students solve daily coding challenges, track their progress, and build consistency through GitHub and LinkedIn activity.

## Pages

### 1. Landing Page `/`

The landing page introduces ABTalks to new students.

It includes:
- Hero section
- Join Challenge CTA
- Dashboard CTA
- Platform features
- How It Works
- Statistics
- Student testimonials
- Footer

### 2. Student Dashboard `/dashboard`

The dashboard is the student's home screen after joining the challenge.

It includes:
- Current coding streak
- Today's challenge
- Challenge progress
- Overall completion
- GitHub and LinkedIn activity
- 60-day challenge progress grid
- Start Challenge button

The dashboard currently uses mock data and does not require authentication or a backend.

### 3. Challenge Day `/day/12`

The Challenge Day page represents the complete experience for a single coding challenge.

It includes:
- Day and challenge information
- Challenge description
- Build requirements
- Completion/progress information
- GitHub submission section
- LinkedIn submission section
- Motivation/progress elements

The current implementation uses mock data and does not require a database or authentication.

## Tech Stack

- Next.js
- TypeScript
- React
- Tailwind CSS
- Next.js App Router

## Routes

```text
/
 /dashboard
 /day/12