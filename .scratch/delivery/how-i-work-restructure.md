# How I Work restructure queue

Branch: `agentic-development-card`. Parallelism: 8.

## 1. Reorder How I Work and add periods to the transition steps

**Decision:**

- In `src/app/pages/how-i-work/data.ts`, order `WORK_SECTIONS` as: Agentic
  Development, then the transition section, then Workstation.
- Transition section: label `Transition` becomes `Path to AI`. Title `The month
  everything changed` becomes `From typing code to directing agents`. Intro
  paragraph `For me, that was October 2026. Here is how I got to that point.`
  becomes `Here is how my work changed, step by step, from typing every line
  myself to directing agents.`
- Add an optional `period` to `WorkSubsection` and set it on the transition
  subsections: By hand `Before 2023`; AI autocomplete `2023–2024`; Functions
  and tests `Early 2025`; Directing an agent `New Year 2026`; Learning to
  trust agents `Summer 2026`; Takeoff `October 2026`. What comes next gets no
  period.
- In Takeoff, `in the feedback loop described below` becomes `in the feedback
  loop described above`, since Agentic Development now comes first.
- The shared `Subsection` component
  (`src/app/components/display/subsection.tsx`) gains an optional `period`
  prop, rendered as a short line above the title. Use the existing Typography
  variant the site uses for dates or small kickers; add a variant only if none
  fits. Update its story (`stories/components/display/subsection.stories.tsx`)
  with a period example.
- Model: Haiku (contained change in data and one shared component). Review
  model: Sonnet, plus an Opus review (first cheapest-tier item of the queue).

**Footprint:** `src/app/pages/how-i-work/data.ts`,
`src/app/components/display/subsection.tsx`,
`stories/components/display/subsection.stories.tsx`; work-section-card passes
subsections through unchanged.

**Depends on:** none.

**Status:** integrated.

**Commits:** e252bc0, 10cb59d, f2ad8e8 (blocking fix).

**Times:** started 2026-12-12 07:27, integrated 2026-12-12 07:33, 6 min.

**Measurements:** implementer Haiku, no restarts; checks passed on first run. Sonnet review (by the implementer): no findings. Opus review: 1 blocking (period breaks the split grid at lg), 2 nits (variant name; period repeated in text, settled by the user: text keeps specific dates). The Opus review caught the blocking finding the Sonnet review missed. Blocking fix on Opus in one round, reviewed by a fresh Opus agent: no blocking, major, or minor findings, 2 nits left (one condition for all three placements; sample period in the WithPeriod story). Fix's checks passed on first run; browser screenshots at 1440px and 400px, light and dark.

## 2. Make the transition periods continuous

**Decision:** in `src/app/pages/how-i-work/data.ts`, change the transition
subsections' periods so they join without gaps: Functions and tests `Early
2025` → `2025`; Directing an agent `New Year 2026` → `First half of 2026`;
Takeoff `October 2026` → `Since October 2026`. Before 2023, 2023–2024, and
Summer 2026 stay; What comes next keeps no period. The paragraphs keep their
more specific dates. Model: chained to item 1's Opus fix agent, as a separate commit.

**Footprint:** `src/app/pages/how-i-work/data.ts`.

**Depends on:** 1.

**Status:** integrated.

**Commits:** 969cd78.

**Times:** started with item 1's fix, integrated 2026-12-12 07:33.
