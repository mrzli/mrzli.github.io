# Project groups and list style

Queue for work on branch `add-js-libraries-project`, based on ccf8554, after
the review of its first four commits and its fixes. Concurrency: up to 8 items at once.

## 1. Quieter bulleted lists

- **Decision:** Make `UnorderedList` (`src/app/components/unordered-list/`)
  quieter everywhere it appears (project cards and Background's education
  highlights): a smaller bullet dot, about 6px instead of 10px (`size-1.5`
  instead of `h-2.5 w-2.5`), in a softer amber than `bg-amber-600` /
  `dark:bg-amber-300` (for example `bg-amber-500/70` and
  `dark:bg-amber-300/70`), vertically centered on the first text line, and
  about half the gap between items (`gap-1.5` instead of `gap-3`). One list
  style for the whole site, no variant. Model: cheapest tier (contained
  styling change in one unit).
- **Footprint:** `src/app/components/unordered-list/*`; stories that show the
  list.
- **Depends on:** none.
- **Status:** integrated.
- **Commits:** 2ee2251.
- **Times:** started 2026-12-12 14:26, integrated 14:30 (4 min); implementer run about 1.8 min.
- **Measurements:** implementer Haiku, no restarts or takeovers; first checks failed once on formatting. Sonnet review: no findings. Opus review (trial): 1 minor design finding the Sonnet review missed (the dot's top margin assumes the prose line height; center it on the line box instead). 0 fix rounds. Tokens: implementer 71k, Opus review 47k.

## 2. Group the Projects page, and add Project Tooling

- **Decision:**
  - Group personal projects, in this order, each group a heading with a
    two-column card grid as today:
    1. **Web:** Personal website, TypeScript libraries.
    2. **Games:** Symbol Jump, Hell Hopper, Suchy Blocks.
    3. **Developer tooling:** Archon, Agent Skills, Project Tooling.
  - Later an "Experimental" group may follow; do not add it now, and add no
    empty groups.
  - Add the same section navigation that Experience, Skills, and How I Work
    use (`ScrollChapters` / `chapterAttributes`), one chapter per group.
  - Model the groups in `src/content/projects.ts` (for example a
    `PROJECT_GROUPS` list of `{ title, projects }` with a content type in
    `src/content/types/personal-projects.ts`), and update every user of
    `PROJECT_ITEMS`, including the ProjectDetails stories, and
    `docs/content.md`.
  - Add a **Project Tooling** project to Developer tooling, last in the
    group, grounded in https://github.com/mrzli/project-tooling and How I
    Work:
    - Text: a template for a project's development tooling. A project that
      uses it gets `bin/dev`, one command for the project's development
      tasks, backed by a Bun package in `tools/`. The commands are declared
      once with the `cli` library, which parses them, writes their help, and
      completes them in the shell. A sync command brings the template's later
      changes into every project that uses it, each on its own branch, so
      agents find the same commands everywhere.
    - Contribution text: grounded in How I Work ("I no longer write code
      myself", project-tooling is "a template I maintain"), for example: "I
      maintain the template and decide what it offers. AI agents implement
      it."
    - Tags: TypeScript, Bun, Bash, Claude Code.
    - Link: `{ label: 'Source Code', href:
      'https://github.com/mrzli/project-tooling' }`.
  - Model: middle tier (page, content model, navigation, and stories across
    several units).
- **Footprint:** `src/content/projects.ts`,
  `src/content/types/personal-projects.ts`, `src/content/types/index.ts`,
  `src/app/pages/projects/**`, `stories/components/display/project-details.stories.tsx`,
  `docs/content.md`, possibly `src/app/components/layout/scroll-chapters.tsx`
  callers for reference only.
- **Depends on:** none.
- **Status:** integrated.
- **Commits:** 29f659c, 70270fa, plus a follow-up linking `cli` in the Project Tooling text.
- **Times:** started 2026-12-12 14:26, integrated 14:30 (4 min); implementer run about 2.5 min.
- **Measurements:** implementer Sonnet, no restarts or takeovers; first checks passed. Opus review: 0 blocking, 1 major (claim not in the README; settled, the sentence comes from How I Work), 1 minor (first inline code in content, left), 2 nits (doc row fixed; `cli` link fixed by main session). 1 fix round. Tokens: implementer 72k.

## Moved out

- **How I Work lists:** moved to backlog item 10, highest priority.

## 3. Bullet color back, centered on its line

- **Decision:** In `src/app/components/unordered-list/unordered-list-bullet.tsx`,
  keep the 6px dot (`size-1.5`) but restore its original color,
  `bg-amber-600 dark:bg-amber-300`. Replace the fixed top margin with
  centering on the first text line: wrap the dot in a box one line tall that
  centers its content (for example `flex h-lh items-center`, or `h-[1lh]` if
  the Tailwind version lacks `h-lh`), so it stays centered in any text size.
  Small change in one unit: goes to a fork.
- **Footprint:** `src/app/components/unordered-list/*`.
- **Depends on:** none.
- **Status:** integrated.
- **Commits:** 173eb40.
- **Times:** started 2026-12-12 15:05, integrated 15:08 (3 min); fork run about 1.4 min.
- **Measurements:** fork (session model); first checks passed. Opus review: 1 nit (centering follows the item's inherited line height; no change). 0 fix rounds. Tokens: fork 194k, review 46k.

## 4. Experience text stays plain

- **Decision:** Experience text is exported to the CV and LinkedIn as plain
  text, while the website renders project text as inline Markdown. State in
  `docs/content.md` that experience entries' project `text` and
  `contributionText` must not use Markdown, and add a Bun test under `test/`
  (run by `bun run test`) that fails when any experience project's `text` or
  `contributionText` contains inline Markdown syntax: `[`, `]`, a backtick,
  `*`, or `_`. Current content must pass. Model: cheapest tier (one test and
  one doc sentence).
- **Footprint:** `test/content/` (new), `docs/content.md`,
  possibly `docs/conventions/testing.md` if it lists test locations.
- **Depends on:** none.
- **Status:** integrated.
- **Commits:** 4c3f3ee, 30d9879, f4e1827.
- **Times:** started 2026-12-12 15:05, integrated 15:08 (3 min); implementer run about 1.3 min.
- **Measurements:** implementer Haiku, no restarts or takeovers; first checks passed. Sonnet review: 1 nit (applied by implementer). Opus review (trial): 1 nit the Sonnet review missed (doc sentence overstated what the test rejects; applied exactly by main session). Tokens: implementer 69k, Opus review 50k.
