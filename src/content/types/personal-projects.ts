import type { LinkItem } from './links';
import type { ProjectDescription } from './project';
import type { TextBlock } from './text-block';

export type PersonalProject = ProjectDescription<TextBlock> & {
  readonly links: readonly LinkItem[];
};
