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

#challenge page prompt
The Landing Page (/) and Student Dashboard (/dashboard) are already completed.
Now build ONLY the third and final required screen:
CHALLENGE DAY
Route: /day/12
IMPORTANT:
- Work with the EXISTING ABTalks project.
- Do NOT create a new project or folder.
- Do NOT create abtalks 2, abtalks 3, etc.
- Do NOT rebuild the Landing Page.
- Do NOT rebuild the Dashboard.
- Do NOT create authentication.
- Do NOT create a backend.
- Do NOT create a database.
- Use realistic mock data.
- Do NOT create any additional pages.
- Do NOT modify unrelated files.
The challenge page represents the complete experience of one coding challenge day.
A student should be able to understand the task and see what they need to submit.
PAGE: /day/12
Create the following sections:
1. HEADER
- ABTalks branding
- Day 12 indicator
- Current streak indicator
- Simple navigation/back button to /dashboard
2. CHALLENGE OVERVIEW
Show:
- "Day 12 of 60"
- Challenge title
- Difficulty
- Estimated time
- Short description
Use a realistic coding challenge, for example:
"Two Sum"
Difficulty: Easy
Estimated time: 30 min
Explain the problem clearly using mock content.
3. WHAT YOU NEED TO BUILD
Clearly explain:
- What the student needs to solve
- Expected input/output
- A small example
- Constraints
Keep it visually readable on a 390px mobile screen.
4. TODAY'S GOAL
Show a clear checklist such as:
☐ Understand the problem
☐ Write the solution
☐ Test the solution
☐ Push your code to GitHub
☐ Share your progress on LinkedIn
5. SUBMISSION / PROOF OF WORK
Create a polished section containing:
- GitHub repository/commit input or mock field
- LinkedIn post input or mock field
- "Submit Proof" button
IMPORTANT:
These do NOT need to actually connect to GitHub or LinkedIn.
Use mock/demo interactions only.
6. COMPLETION STATE
Include a way for the student to mark the challenge as completed using mock client-side state.
For example:
"Mark Challenge Complete"
After clicking it, visually show:
"Day 12 Completed ✓"
Do not create backend persistence.
7. MOTIVATION
Add a small motivational section showing something like:
"12 days completed. Keep your streak alive."
Keep it subtle and consistent with the ABTalks design.
DESIGN:
- Match the existing Landing Page and Dashboard design.
- Dark theme.
- Premium modern UI.
- Mobile-first at exactly 390px.
- Rounded cards.
- Glassmorphism where appropriate.
- Gradient accents.
- Clean typography.
- Excellent spacing.
- Smooth but subtle animations.
- No horizontal scrolling.
- Make the challenge content easy to read.
RESPONSIVENESS:
The hackathon evaluator will open:
 /day/12
at 390px width.
Make this viewport the priority.
NAVIGATION:
- Back/Dashboard button → /dashboard
- Do not create any other routes.
TECH:
- Use the existing Next.js App Router project.
- TypeScript.
- Tailwind CSS.
- Reuse existing components where appropriate.
- Follow the existing project structure.
- Do not unnecessarily modify existing pages.
IMPORTANT:
Before coding, inspect the existing Landing Page and Dashboard styling so the Challenge page feels like the SAME ABTalks product.

# added streak and days table
I need you to fix a few consistency and sizing issues in the EXISTING ABTalks Dashboard (/dashboard).

IMPORTANT:
- Work ONLY inside the current existing ABTalks project.
- DO NOT create a new project or folder such as abtalks 7, abtalks 8, etc.
- Inspect the existing Dashboard implementation before editing.
- Do not change the Landing Page or Challenge Day page unnecessarily.
- Do not add backend/auth/database.
- Use the existing mock-data approach.

MAIN FIX — CURRENT DAY MUST BE 12:

The current student's streak is DAY 12.

Therefore, the dashboard must consistently represent the student as being on Day 12.

Update all relevant dashboard UI/mock data so that:
- Streak = 12 days / 12d
- Current challenge = Day 12
- Progress = 12/60
- Completed days = 1–11
- Day 12 = CURRENT/ACTIVE
- Days 13–60 = UPCOMING
- Remaining = 48 days

IMPORTANT:
Do not leave any conflicting values such as:
- 2d streak
- 2/60 progress
- Day 3 current
- 2 completed days

Everything on the dashboard should tell the same story: THE STUDENT IS CURRENTLY ON DAY 12.

60-DAY ROADMAP:

The current roadmap is visually too large.

Make the roadmap/grid slightly smaller and more compact while keeping it easy to tap on mobile.

Requirements:
- Keep all 60 days.
- Keep the same visual states:
  - Days 1–11 → completed
  - Day 12 → current
  - Days 13–60 → upcoming
- Keep "12/60" in the roadmap header.
- Reduce the overall card/grid size and padding.
- Reduce the size of each day cell slightly.
- Keep the grid readable at 390px mobile width.
- Do NOT make it so small that the numbers become difficult to tap/read.
- Avoid horizontal scrolling.

# Fixed minor flaws
I want a DESIGN-ONLY improvement to the existing ABTalks project.

IMPORTANT:
- Work ONLY inside the current existing ABTalks project.
- DO NOT create a new project/folder such as abtalks 8, abtalks 9, etc.
- Do NOT change the existing functionality, routes, mock data, or interactions.
- Do NOT add backend, authentication, database, or new features.
- Do NOT change the required routes: /, /dashboard, /day/12.

DESIGN CHANGE:

Improve the existing UI using a tasteful GLASSMORPHISM design system, especially on the Dashboard.

Use:
- backdrop blur
- semi-transparent dark backgrounds
- subtle translucent borders
- soft shadows
- layered glass cards
- subtle gradients
- good contrast between text and backgrounds

IMPORTANT: Glassmorphism is being used to IMPROVE readability, not reduce it.

Readability requirements:
- Main text must remain high contrast.
- Secondary text must remain clearly readable.
- Do not make cards excessively transparent.
- Use enough background opacity behind text.
- Avoid excessive blur that makes content difficult to read.
- Keep buttons clearly distinguishable and easy to tap.
- Maintain strong visual hierarchy.

Apply the style consistently to:
1. Dashboard header
2. Stats cards
3. Learning path card
4. 60-Day Roadmap card
5. Roadmap day cells
6. Leaderboard card
7. Any existing dashboard navigation/buttons

Keep the existing ABTalks dark theme and color language.

MOBILE-FIRST:
The hackathon evaluates at 390px width.
Make sure:
- No horizontal scrolling
- Cards fit properly
- Text remains readable
- Buttons remain touch-friendly
- Glass effects don't make the UI cluttered

DO NOT redesign the entire application.
This is only a visual polish pass on the existing UI.