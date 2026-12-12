import { Typography } from '@components';
import type { ReactNode } from 'react';

import type { PersonalProjectGroup } from '@/content/types';
import { chapterAttributes } from '@/hooks';

import { ProjectCard } from './project-card';

export type ProjectGroupSectionProps = PersonalProjectGroup;

export function ProjectGroupSection({ title, projects }: ProjectGroupSectionProps): ReactNode {
  return (
    <section {...chapterAttributes(title)} className='flex flex-col gap-4'>
      <Typography variant='heading-2'>{title}</Typography>
      <div className='grid grid-cols-1 gap-4 lg:grid-cols-2'>
        {projects.map((project) => (
          <ProjectCard key={project.title} {...project} />
        ))}
      </div>
    </section>
  );
}
