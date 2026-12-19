import type { LinkItem, TextBlock } from '@/content/types';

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
  readonly blocks: readonly TextBlock[];
}

export const WORK_SECTIONS: readonly WorkSection[] = [
  {
    label: 'Agentic Development',
    title: 'How I direct AI coding agents',
    paragraphs: [
      'I build software by directing AI coding agents, mainly Claude Code, through the whole cycle: clarifying requirements, design, planning, implementation, and review.',
      'I treat the process itself as something to engineer. The skills, rules, and checks that steer the agents are versioned like code and improved over time.',
    ],
    subsections: [
      {
        title: 'Who does what',
        blocks: [
          'I delegate as much of the work as I can. I no longer write code myself, and agents make many of the architectural decisions too, guided by my earlier decisions and the rules I have set.',
          'I set the direction and decide how the work is done: the coding style, what kind of verification a project gets and which tools run it, the commands a project offers, and the libraries and project templates that new work starts from. I work out many of these together with the agents and refine them with each project.',
          'I check the results at a high level, sometimes decide on module organization or the architecture myself, and correct the agents when they get something wrong.',
        ],
      },
      {
        title: 'Working in parallel',
        blocks: [
          'Sometimes I still focus on one thing at a time and work through it step by step.',
          'Agents make parallel work much easier, though. The most direct way is to hand them a group of tasks at once. Tasks that do not touch the same part of the code can usually run in parallel, each agent on its own branch.',
          'While the agents work, I can keep working too. In the same session, I design the next feature or plan the next group of tasks.',
        ],
      },
      {
        title: 'Switching between efforts',
        blocks: [
          'I cannot do several things at once myself, but I can multiplex. I design one piece of work, hand it to the agents, and switch to a session where I work on something else. That helps when projects are related, such as when I update my skills alongside a project that uses them, or when I have to wait for the agents to finish some work before I can make the next decision in that repository.',
          'A session can also work across several repositories at once, either from a directory above them or by coordinating the sessions in each repository.',
        ],
      },
      {
        title: 'A system, not ad hoc prompting',
        blocks: [
          'I maintain a public collection of a few dozen [agent skills](https://github.com/mrzli/skills), reusable instructions that an agent loads for a specific kind of task. They cover design, implementation, code and architecture review, bug fixing, and implementing agreed work in the background.',
          'Routing tests check that an agent picks the right skill for a request.',
          "My newer projects start from a template I maintain, [project-template](https://github.com/mrzli/project-template), with layers for general rules, development tooling, and individual languages. It sets up a single command for a project's development tasks and keeps every layer in sync, so agents find the same rules and commands everywhere.",
          'A group of related repositories, such as my family of libraries, gets a meta repository of its own. It holds what the repositories share but none of them owns: plans, the backlog, investigations, the library templates, and the instructions for sessions that work across the whole group.',
        ],
      },
      {
        title: 'Instructions kept like code',
        blocks: [
          'My [global agent rules](https://github.com/mrzli/archon/blob/master/data/home/.agents/AGENTS.md) are part of Archon, my workstation setup, so every project and machine uses the same rules. They define when an agent must ask for approval, how it reports its choices, and how it keeps Git history clean. They also put the quality of the result, such as the code, ahead of how much time and work the agents need to reach it, within reason.',
          'Other rules shape how agents report back, so I can take in results quickly. I mostly dictate, so every question and option gets a short ID that I can refer to by saying the ID.',
        ],
      },
      {
        title: 'Quality controls',
        blocks: [
          "I automate as much of the checking as I can, setting up tests, linters, and other checks with the agents' help, so the work is verified deterministically rather than by judgment alone. Each project states which checks each kind of change requires.",
          'Each agent runs on a model that fits its kind of work: the cheapest for contained changes, a middle one for changes across several parts of the code, and the most capable for bugs, performance work, investigations, and open design questions. Before a change is merged, another agent reviews it, usually on the most capable model, as deeply as its risk calls for. User interface changes are also checked in the running application, such as a real browser for a website.',
        ],
      },
      {
        title: 'Improving the process',
        blocks: [
          'Periodically, I look back at recent work to see where it went wrong or slowed down, such as recurring agent mistakes or weak verification, and adjust the skills and rules to match.',
          'This forms a feedback loop, in which each improvement makes the next one easier. Better skills make the agents work better, a better project workflow makes changes faster and verification cheaper, and a better architecture makes new features easier to add.',
        ],
      },
      {
        title: 'What this means for clients',
        blocks: [
          'Agentic development has raised the baseline. Even when people mostly keep their pre-agentic work processes and only use agents as tools, the work gets better and faster.',
          'Moving further toward the agentic way of working brings much more. With some reasonable compromises, the speedup can be dramatic, by an order of magnitude or more.',
          'Like everything, it is a trade-off. The client says what they are looking for, I explain the options with their pros and cons, and together we settle on how the work is done. That choice, in turn, decides how far and how fast the work can go.',
          'Either way, more of my time goes to requirements, design, review, and understanding the problem domain.',
        ],
      },
    ],
    links: [
      {
        href: 'https://github.com/mrzli/skills',
        label: 'Agent skills on GitHub',
      },
      {
        href: 'https://github.com/mrzli/project-template',
        label: 'Project template on GitHub',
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
        blocks: [
          'For most of my career, every line of code was a conscious decision. I typed most of it by hand, with help from autocomplete, snippets, and code generators. I cared about clean, readable code and clear architecture, and when a codebase lacked both, I had to restructure it by hand.',
        ],
      },
      {
        title: 'AI autocomplete',
        period: '2023–2024',
        blocks: [
          "Around 2023 or 2024, GitHub Copilot's suggestions started to help. Autocomplete was the extent of my AI use in development, but even that was useful.",
        ],
      },
      {
        title: 'Functions and tests',
        period: '2025',
        blocks: [
          'By the first half of 2025, I was using models to write self-contained functions and full unit test files. The code they produced was not always perfect, but it removed much of the tedium.',
        ],
      },
      {
        title: 'Directing an agent',
        period: 'First half of 2026',
        blocks: [
          'Over the 2026 New Year holidays, I had a few days to experiment. The models and tools had improved a lot. With light effort over about ten days, I built a small application of about 3,000 lines, including tests. I guided the agent explicitly, telling it what to build and how, and it wrote the code. That was my first real wow moment.',
          'Back on client projects, agents could often fully resolve small, well-defined issues.',
        ],
      },
      {
        title: 'Learning to trust agents',
        period: 'Summer 2026',
        blocks: [
          'In the summer of 2026, I started experimenting with Codex and newer models, GPT-5.6 Sol and later GPT-6 Astra. It took a few weeks to learn to let them work on their own and trust the result.',
          "By the end of the summer, I still worked one request at a time: ask, wait for the result, repeat. Working that way, Codex wrote all the code for this site's later features and improvements, a substantial share of the whole, and helped me structure its content.",
        ],
      },
      {
        title: 'Takeoff',
        period: 'Since October 2026',
        blocks: [
          "In early October 2026, I tried Anthropic's Claude Opus 5.5, and from there things took off quickly. The model works remarkably well. At the same time, my process changed dramatically, in the feedback loop described above. Development has become incredibly fun. I say what I want and get it, and so far the only limit seems to be how fast I can think through features and architecture.",
          'By some raw measures, by December 2026 my output was about a hundred times what it was before I worked with agents, and most of that growth came after October. That is probably not far from what many others who embraced agentic development have seen. This way of working has some downsides, but they are small next to the gain. I measured it mostly on personal projects, though. Client work comes with more constraints, so the gain there is still large, but probably not as dramatic.',
        ],
      },
    ],
    links: [],
  },
  {
    label: 'Workstation',
    title: 'A workstation defined as code',
    paragraphs: [
      'My base system is [Omarchy](https://omarchy.org/), and everything I add on top of it, the programs I use and their settings, is defined as code in my repository [Archon](https://github.com/mrzli/archon). Keeping a machine up to date with it takes one short command.',
    ],
    subsections: [
      {
        title: 'The problem',
        blocks: [
          {
            items: [
              'Setting up a computer used to be a pain. Reinstalling meant installing every tool and recreating every setting by hand.',
              'I did not want a broken or lost computer to cost me data, or the time to set everything up manually again. Such an event is unlikely, but it would have been a big problem if it happened.',
              'I use more than one computer, and I wanted the same setup on all of them, easy to keep in sync.',
            ],
          },
        ],
      },
      {
        title: 'The system',
        blocks: [
          'I use Omarchy, a ready-made Arch Linux setup built around the Hyprland window manager. Linux gives me complete flexibility. Omarchy is modern, looks and feels great, and comes set up close to how I want to work, so I get everything I need with little effort. It is also built with agentic development in mind, which suits how I work.',
        ],
      },
      {
        title: 'What Archon does for me',
        blocks: [
          {
            items: [
              'The initial setup of a new computer takes a few commands and a few minutes to download and install everything. Later updates take one command and a few seconds.',
              'My whole setup is in Archon, and all my code and data, Archon included, are stored remotely or can be regenerated, so if a computer fails, I lose nothing I cannot replace. I can also switch between machines freely.',
              'Every machine has the same tools and settings, including my [AI agent skills](https://github.com/mrzli/skills) and global agent rules. When I change how the agents work, one command applies the change and restarts every running agent session with it.',
              'All my projects live in one place and stay in sync, and I can see at a glance where work is left unfinished. I keep my secrets, such as API tokens, in one place and sync them to all my projects with one command.',
              'One command opens and closes workspaces to match the projects I choose to work on. When I want to read the code itself, the same command opens those projects in an editor.',
            ],
          },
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
