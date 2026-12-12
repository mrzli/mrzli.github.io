import type { ReactNode } from 'react';

import type { TextBlock } from '@/content/types';

import { cn } from '../../util';
import { UnorderedList } from '../unordered-list';
import { InlineMarkdown } from './inline-markdown';
import { Typography } from './typography';

export interface ProseBlocksProps {
  readonly blocks: readonly TextBlock[];
  readonly className?: string;
}

export function ProseBlocks({ blocks, className }: ProseBlocksProps): ReactNode {
  return (
    <Typography variant='prose' as='div' className={cn('space-y-4', className)}>
      {blocks.map((block, index) =>
        typeof block === 'string' ? (
          <p key={index}>
            <InlineMarkdown text={block} />
          </p>
        ) : (
          <UnorderedList
            key={index}
            items={block.items}
            renderItem={(item) => (
              <span>
                <InlineMarkdown text={item} />
              </span>
            )}
          />
        ),
      )}
    </Typography>
  );
}
