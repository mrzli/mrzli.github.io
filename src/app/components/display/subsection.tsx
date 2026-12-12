import type { ReactNode } from 'react';

import { cn } from '../../util';
import { SPLIT_LAYOUT_CLASS_NAME } from '../layout/split-layout';
import { ProseParagraphs } from './prose-paragraphs';
import { Typography } from './typography';

export interface SubsectionProps {
  readonly title: string;
  readonly period?: string;
  readonly paragraphs: readonly string[];
  readonly split?: boolean;
}

export function Subsection({
  title,
  period,
  paragraphs,
  split = false,
}: SubsectionProps): ReactNode {
  // In the split layout, the period sits above the title in the heading column, and the paragraphs share the title's row so their first line aligns with the title's baseline.
  const placeBelowPeriod = split && period !== undefined;

  return (
    <section className={cn('flex flex-col gap-2', split && SPLIT_LAYOUT_CLASS_NAME)}>
      {period !== undefined && (
        <Typography
          variant='card-title-muted'
          as='p'
          className={cn(split && 'lg:col-start-1 lg:row-start-1')}
        >
          {period}
        </Typography>
      )}
      <Typography
        variant='heading-3'
        className={cn(placeBelowPeriod && 'lg:col-start-1 lg:row-start-2')}
      >
        {title}
      </Typography>
      <ProseParagraphs
        paragraphs={paragraphs}
        className={cn(placeBelowPeriod && 'lg:col-start-2 lg:row-start-2')}
      />
    </section>
  );
}
