import { describe, expect, test } from 'bun:test';

import { EXPERIENCE_SECTIONS } from '../../src/content/experience';
import type { ExperienceEntry, ExperienceProject } from '../../src/content/types';

const INLINE_MARKDOWN_CHARACTERS = /[[\]`*_]/;

describe('EXPERIENCE_SECTIONS', () => {
  test('keeps project text and contribution text free of inline Markdown', () => {
    expect(findMarkdownViolations(EXPERIENCE_SECTIONS)).toEqual([]);
  });
});

function findMarkdownViolations(sections: readonly ExperienceEntry[]): readonly string[] {
  return sections.flatMap((section) => section.projects.flatMap(findProjectViolations));
}

function findProjectViolations(project: ExperienceProject): readonly string[] {
  return [
    ...findParagraphViolations(project, 'text', project.text),
    ...findParagraphViolations(project, 'contributionText', project.contributionText),
  ];
}

function findParagraphViolations(
  project: ExperienceProject,
  field: 'text' | 'contributionText',
  paragraphs: readonly string[],
): readonly string[] {
  return paragraphs
    .filter((paragraph) => INLINE_MARKDOWN_CHARACTERS.test(paragraph))
    .map((paragraph) => `${project.contentKey} (${project.title}) ${field}: ${paragraph}`);
}
