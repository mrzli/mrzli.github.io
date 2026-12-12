import type { ReactNode } from 'react';

import { cn } from '../../util';
import { InlineMarkdown } from './inline-markdown';
import { Typography } from './typography';

export interface ProseParagraphsProps {
  readonly paragraphs: readonly string[];
  readonly className?: string;
}

export function ProseParagraphs({ paragraphs, className }: ProseParagraphsProps): ReactNode {
  return (
    <Typography variant='prose' as='div' className={cn('space-y-4', className)}>
      {paragraphs.map((paragraph, index) => (
        <p key={index}>
          <InlineMarkdown text={paragraph} />
        </p>
      ))}
    </Typography>
  );
}
