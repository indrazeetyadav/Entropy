#landing page prompt
I am participating in a 48-hour hackathon.
Do NOT build the entire application.
Today I only want to build the Landing Page of an app called ABTalks.
Context:
ABTalks is a platform where students join a 60-day coding challenge. Every day they solve a challenge, push code to GitHub, post on LinkedIn, and build consistency.
Your task is to create ONLY the Landing Page using:
- Next.js (App Router)
- TypeScript
- Tailwind CSS
- Mobile-first design (390px width)
- Reusable React components
The landing page should include:
1. Hero Section
- Modern headline
- Short description
- "Join Challenge" button
- "Explore Dashboard" button
- Beautiful illustration or abstract coding-themed graphics
2. Features Section
Show 6 feature cards:
- Daily Coding Challenges
- GitHub Integration
- LinkedIn Growth
- Progress Tracking
- Community Learning
- AI Study Coach (Coming Soon)
3. How It Works
A simple 4-step timeline:
Join → Code Daily → Share Progress → Become Job Ready
4. Why Choose ABTalks
Display statistics using mock data:
- 10,000+ Students
- 60-Day Challenge
- 95% Completion Satisfaction
- 500+ Coding Problems
5. Testimonials
Three student testimonial cards using mock data.
6. Footer
- Logo
- Quick links
- Social links
- Copyright
Design Requirements:
- Premium modern UI
- Dark mode by default
- Rounded cards
- Gradient buttons
- Glassmorphism where appropriate
- Smooth hover animations
- Excellent spacing and typography
- Fully responsive
- Production-ready code
Do not create the dashboard.
Do not create the Day page.
Do not create backend code.
Do not use a database.
Only create the Landing Page.

#dashboard propmt
The Landing Page (/) is already completed.
Now build ONLY the second required screen from the hackathon brief:
STUDENT DASHBOARD
Route: /dashboard
IMPORTANT:
- Do NOT rebuild or redesign the existing Landing Page.
- Do NOT create authentication.
- Do NOT create login/signup pages.
- Do NOT create a backend.
- Do NOT create a database.
- Use realistic mocked data.
- Do NOT build the Challenge Day page yet.
- Do NOT build any pages other than /dashboard.
Hackathon context:
ABTalks is a platform for Indian college students doing a 60-day coding challenge.
Every day students:
- Solve a coding challenge
- Push their work to GitHub
- Share their progress on LinkedIn
- Maintain a learning streak
The Student Dashboard is the home screen after a student joins/logs in.
HACKATHON REQUIREMENT:
The dashboard should clearly show:
1. CURRENT STREAK
- Prominent streak counter
- Example: "12 day streak"
- Show a visual streak indicator
- Include a motivating message
- Also handle the visual state where the student has no streak
2. TODAY'S TASK
- Clearly show today's challenge
- Challenge title
- Short description
- Difficulty
- Estimated time
- "Start Challenge" button
- The button should navigate to /day/12
3. PROGRESS THROUGH THE CHALLENGE
- Show progress such as "12 / 60 days"
- Progress bar
- Percentage completion
- A visual representation of completed days
4. OVERALL COMPLETION
- Show completed challenges
- Remaining challenges
- Overall completion percentage
5. STUDENT STANDING / ACHIEVEMENTS
- Show a simple mock ranking such as:
  "You're ahead of 78% of students"
- Include a few achievement/badge cards
- Keep this realistic and visually clean
6. RECENT ACTIVITY
Show a small list of recent activity such as:
- Day 11 completed
- GitHub proof submitted
- LinkedIn post submitted
- Day 10 completed
7. MOBILE-FIRST DESIGN
The evaluation will open the page at 390px width.
Design the dashboard mobile-first for 390px.
The dashboard should:
- Feel excellent on a phone
- Have comfortable touch targets
- Avoid horizontal scrolling
- Use clear visual hierarchy
- Have excellent spacing
- Be easy to understand at a glance
DESIGN:
- Match the existing ABTalks visual language from the Landing Page
- Dark theme
- Premium modern UI
- Rounded cards
- Glassmorphism where appropriate
- Gradient accents/buttons
- Subtle animations
- Clean typography
- Consistent spacing
- Reuse existing components wherever possible
NAVIGATION:
Include a simple mobile-friendly navigation/header with:
- ABTalks branding
- Dashboard indicator
- Profile/avatar area
The "Start Challenge" button MUST link to:
 /day/12
Do not implement real authentication. The profile can use mock data.
IMPORTANT EDGE CASES:
Make the UI structure capable of representing:
- First day with 0 streak
- A normal active streak
- A missed day
- Empty profile data
For the current demo, use realistic mock data for an active student with:
- 12 day streak
- Day 12 current challenge
- 12/60 progress
- GitHub and LinkedIn submissions represented as mock completed activity
TECH:
- Use the existing project stack.
- Next.js App Router
- TypeScript
- Tailwind CSS
- Reusable React components
- Follow the existing project structure.
- Do not unnecessarily modify unrelated files.
BEFORE CODING:
Inspect the existing Landing Page components and styling so the Dashboard looks like the same product, not a separate design.
AFTER CODING:
1. Tell me exactly which files you created/modified.
2. Tell me the command to run the project.
3. Confirm that /dashboard works.
4. Confirm that the "Start Challenge" button points to /day/12.
5. Do not build /day/12 yet.