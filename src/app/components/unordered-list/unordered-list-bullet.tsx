import type { ReactNode } from 'react';

export function UnorderedListBullet(): ReactNode {
  // The wrapper is one line tall, so the dot stays centered on the first line at any text size.
  return (
    <span className='flex h-lh shrink-0 items-center'>
      <span className='size-1.5 rounded-full bg-amber-600 dark:bg-amber-300' />
    </span>
  );
}
