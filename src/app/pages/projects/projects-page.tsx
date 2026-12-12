import { PageContainer, Typography } from '@components';
import type { ReactNode } from 'react';

import { PROJECT_GROUPS } from '@/content/projects';

import { ProjectGroupSection } from './components';

export function ProjectsPage(): ReactNode {
  return (
    <PageContainer title='Projects'>
      <div className='flex flex-col gap-10'>
        <Typography variant='prose'>Projects I built in my free time.</Typography>
        {PROJECT_GROUPS.map((group) => (
          <ProjectGroupSection key={group.title} {...group} />
        ))}
      </div>
    </PageContainer>
  );
}
