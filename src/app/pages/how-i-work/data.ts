import type { LinkItem } from '@/content/types';

export interface WorkSection {
  readonly label: string;
  readonly title: string;
  readonly paragraphs: readonly string[];
  readonly subsections: readonly WorkSubsection[];
  readonly links: readonly LinkItem[];
}

export interface WorkSubsection {
  readonly title: string;
  readonly period?: string;
  readonly paragraphs: readonly string[];
}

export const WORK_SECTIONS: readonly WorkSection[] = [
  {
    label: 'Agentic Development',
    title: 'How I direct AI coding agents',
    paragraphs: [
      'I build software by directing AI coding agents, mainly Claude Code, through the whole cycle: clarifying requirements, design, planning, implementation, and review. I make the decisions and judge the results.',
    ],
    subsections: [
      {
        title: 'What I keep for myself',
        paragraphs: [
          'I own the requirements, architecture, naming, and scope, and I decide whether a result is good enough. Agents propose and implement. I approve or reject their proposals, have them report every choice they made beyond what I approved, and correct their mistakes.',
        ],
      },
      {
        title: 'Working in parallel',
        paragraphs: [
          'I cannot truly multitask, but I can multiplex. In one main session, I discuss and decide the next items while background agents implement what we already agreed, often more than ten in a session, each on its own branch. When an effort spans several repositories, one session coordinates the sessions in the others.',
        ],
      },
      {
        title: 'A system, not ad hoc prompting',
        paragraphs: [
          'I maintain a public collection of about 30 [agent skills](https://github.com/mrzli/skills), reusable instructions an agent loads for one kind of task. They cover planning, implementation, code and architecture review, bug fixing, and implementing agreed work in the background while the discussion continues. Routing tests check that an agent picks the right skill for a request.',
        ],
      },
      {
        title: 'Instructions kept like code',
        paragraphs: [
          'My global agent rules are versioned in Git and installed with my workstation setup, so every project and machine uses the same rules. They define when an agent must ask for approval, how it reports its choices, that it ranks options by the quality of the result rather than the effort, and how it keeps Git history linear. They also shape how agents report back so that I can take in results quickly. I mostly dictate, so every question and option gets a short ID that I can answer in a word.',
        ],
      },
      {
        title: 'Quality controls',
        paragraphs: [
          "Each project states which checks each kind of change requires. I review changes before they are merged, check user interface changes in a real browser, and keep each self-contained change in its own commit. Each agent runs on a model that fits its task: a cheaper one for contained changes, the most capable one for design questions, bugs, and reviews. Each review is sized to the change's risk.",
        ],
      },
      {
        title: 'Improving the process',
        paragraphs: [
          'After finishing work, I look at where it went wrong or slowed down, such as recurring agent mistakes or weak verification, and adjust the skills and rules to match. This forms a feedback loop, in which each improvement makes the next one easier. Better skills make the agents work better, a better project workflow makes changes faster and verification cheaper, and a better architecture makes new features easier to add.',
        ],
      },
      {
        title: 'What this means for clients',
        paragraphs: [
          'My architecture and code standards are the same as before. More of my time goes to requirements, design, review, and understanding the problem domain.',
        ],
      },
    ],
    links: [
      {
        href: 'https://github.com/mrzli/skills',
        label: 'Agent skills on GitHub',
      },
    ],
  },
  {
    label: 'Path to AI',
    title: 'From typing code to directing agents',
    paragraphs: [
      'Here is how my work changed, step by step, from typing every line myself to directing agents.',
    ],
    subsections: [
      {
        title: 'By hand',
        period: 'Before 2023',
        paragraphs: [
          'For most of my career, every line of code was a conscious decision. I typed most of it by hand, with help from autocomplete, snippets, and code generators. I cared about clean, readable code and clear architecture, and when a codebase lacked both, I had to restructure it by hand.',
        ],
      },
      {
        title: 'AI autocomplete',
        period: '2023–2024',
        paragraphs: [
          "Around 2023 or 2024, GitHub Copilot's suggestions started to help. Autocomplete was the extent of my AI use in development, but even that was useful.",
        ],
      },
      {
        title: 'Functions and tests',
        period: '2025',
        paragraphs: [
          'By the first half of 2025, I was using models to write self-contained functions and full unit test files. The code they produced was not always perfect, but it removed much of the tedium.',
        ],
      },
      {
        title: 'Directing an agent',
        period: 'First half of 2026',
        paragraphs: [
          'Over the 2026 New Year holidays, I had a few days to experiment. The models and tools had improved a lot. With light effort over about ten days, I built a small application of about 3,000 lines, including tests. I guided the agent explicitly, telling it what to build and how, and it wrote the code. That was my first real wow moment.',
          'Back on client projects, agents could often fully resolve small, well-defined issues.',
        ],
      },
      {
        title: 'Learning to trust agents',
        period: 'Summer 2026',
        paragraphs: [
          'In the summer of 2026, I started experimenting with Codex and newer models, GPT-5.6 Sol and later GPT-6 Astra. It took a few weeks to learn to let them work on their own and trust the result.',
          "By the end of the summer, I still worked one request at a time: ask, wait for the result, repeat. Working that way, Codex wrote all the code for this site's later features and improvements, a substantial share of the whole, and helped me structure its content.",
        ],
      },
      {
        title: 'Takeoff',
        period: 'Since October 2026',
        paragraphs: [
          "In early October 2026, I tried Anthropic's Claude Opus 5.5, and from there things took off quickly. The model works remarkably well. At the same time, my process changed dramatically, in the feedback loop described above. Development has become incredibly fun: I say what I want and get it, and so far the only limit seems to be how fast I can think through features and architecture.",
          'By some raw measures, by December 2026 my output was about a hundred times what it was before I worked with agents, and most of that growth came after October. That is probably not far from what many others who embraced agentic development have seen. It has some downsides, but they are small next to the gain. I measured it mostly on personal projects, though. Client work comes with more constraints, so the gain there is still large, but probably not as dramatic.',
        ],
      },
    ],
    links: [],
  },
  {
    label: 'Workstation',
    title: 'A workstation defined as code',
    paragraphs: [
      'I would rather solve a problem properly once than keep dealing with it again and again. Setting up and maintaining computers was one of those problems, so I define my whole workstation as code, in a repository called [Archon](https://github.com/mrzli/archon) that builds on the base [Omarchy](https://omarchy.org/) system.',
    ],
    subsections: [
      {
        title: 'The problem',
        paragraphs: [
          'I used to hate setting up a computer. Reinstalling meant installing every tool and recreating every setting by hand, which was long and annoying.',
          'I also did not want a broken or lost computer to cost me data, or the time to set everything up again. Such an event is unlikely, but would be disruptive.',
          'I also use more than one computer, and I wanted to be able to switch between them easily.',
        ],
      },
      {
        title: 'The system',
        paragraphs: [
          'I use Omarchy, a ready-made Arch Linux setup built around the Hyprland window manager. Linux gives me complete flexibility, and Omarchy is modern, looks and feels great, and comes set up close to how I want to work, so I get everything I need with little effort. It is also built with agentic development in mind, which suits how I work. It is a perfect fit for me. Archon builds on it, adding the software and configuration I use and removing what I do not.',
        ],
      },
      {
        title: 'What Archon does for me',
        paragraphs: [
          'A new computer becomes my development workstation with one setup run. The initial setup usually takes a few minutes to download and install everything, and any later setup usually takes seconds. My whole setup is in Archon, and all my code and data, Archon included, are stored remotely or can be regenerated, so if a computer fails, I lose nothing I cannot replace. I can also switch between machines freely.',
          'Every machine has the same tools and settings, including my [AI agent skills](https://github.com/mrzli/skills) and instructions. When I change how the agents work, every running agent session picks up the change at once.',
          'All my projects live in one place and stay in sync, and I can see at a glance where work is left unfinished. I keep my secrets, such as API tokens, in one place and sync them to all my projects with one command.',
          'One command opens and closes workspaces to match the projects I choose to work on. When I want to read the code itself, the same command opens those projects in an editor.',
        ],
      },
    ],
    links: [
      {
        href: 'https://github.com/mrzli/archon',
        label: 'Archon on GitHub',
      },
    ],
  },
];
