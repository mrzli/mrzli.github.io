# Queue: rename Project Tooling to Project Template

Source: handoff from the personal project-template repository. The GitHub
repository `mrzli/project-tooling` was renamed to `mrzli/project-template` on
2026-12-19.

## 1. Use the new name and address on the site

- Status: integrated
- Decision:
  - `src/content/projects.ts`: the projects entry titled "Project Tooling" gets
    the title "Project Template", and its "Source Code" link becomes
    `https://github.com/mrzli/project-template`.
  - `src/app/pages/how-i-work/data.ts`: the paragraph's link
    `[project-tooling](https://github.com/mrzli/project-tooling)` becomes
    `[project-template](https://github.com/mrzli/project-template)`; the link
    labeled "Project tooling on GitHub" gets the new address and the label
    "Project template on GitHub".
  - `.scratch/backlog.md` item 10: "Project Tooling" becomes "Project Template".
  - Keep every description as it is: it still matches what the repository
    does today (`bin/dev`, the `tools/` package, the sync command). Do not
    describe the planned general template.
  - Model: fork of the main session (a few lines, no open design question).
- Footprint: the three files above. A repository-wide search for
  `project-tooling` and "Project Tooling" found no other mentions.
- Depends on: none
- Commits: e2ba745 (site), 7a6275f (backlog)
- Times: started 2026-12-19 16:30, integrated 2026-12-19 16:32, 2 min; implementer run 34 s, review 22 s
- Measurements: fork of the main session (Opus 5.5), no restarts or takeovers; review on Opus: 0 blocking, 0 major, 1 minor (old name in the backlog, already fixed by 7a6275f), 0 nits; no fix rounds; first run of required checks passed; implementer 74k tokens, reviewer 50k tokens

## 2. Describe the layered template

- Status: integrated
- Decision: the user asked to describe what the template is becoming now,
  since they are making the repository changes immediately. Use only what the
  user gave: layers for general rules, development tooling, and individual
  languages. Keep the existing tooling details.
  - `src/content/projects.ts`, Project Template entry: replace the first text
    paragraph with:
    "A layered template for my projects, with layers for general rules, development tooling, and individual languages. The tooling layer gives a project `bin/dev`, one command for the project's development tasks, backed by a Bun package in `tools/`."
    Keep the other paragraphs, contribution text, tags, and link.
  - `src/app/pages/how-i-work/data.ts`: replace the paragraph that links
    project-template with:
    "My newer projects start from a template I maintain, [project-template](https://github.com/mrzli/project-template), with layers for general rules, development tooling, and individual languages. It sets up a single command for a project's development tasks and keeps every layer in sync, so agents find the same rules and commands everywhere."
  - Model: fork of the main session (two strings, wording settled).
- Footprint: the two files above.
- Depends on: 1
- Commits: 8268726 (descriptions), 846301d (review nit: rules in the sync paragraph)
- Times: started 2026-12-19 16:33, integrated 2026-12-19 16:34, 1 min; implementer run 23 s, review 19 s
- Measurements: fork of the main session (Opus 5.5), no restarts or takeovers; review on Opus: 0 blocking, 0 major, 0 minor, 2 nits (one applied as suggested, tags left as they are); no fix review needed; first run of required checks passed; implementer 81k tokens, reviewer 49k tokens
