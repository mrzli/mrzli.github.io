import type { LinkItem } from './links';
import type { ProjectDescription } from './project';
import type { TextBlock } from './text-block';

export type PersonalProject = ProjectDescription<TextBlock> & {
  readonly links: readonly LinkItem[];
};

export interface PersonalProjectGroup {
  readonly title: string;
  readonly projects: readonly PersonalProject[];
}
