import { Card, ProjectDetails } from '@components';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { MemoryRouter } from 'react-router';

import { EXPERIENCE_SECTIONS } from '@/content/experience';
import { PROJECT_GROUPS } from '@/content/projects';

const meta = {
  component: ProjectDetails,
  decorators: [
    (Story) => (
      <Card padding='large'>
        <div className='flex flex-col gap-4'>
          <Story />
        </div>
      </Card>
    ),
  ],
} satisfies Meta<typeof ProjectDetails>;

export default meta;
type Story = StoryObj<typeof meta>;

const projects = PROJECT_GROUPS.flatMap((group) => group.projects);
const personalProject = projects[0];

export const PersonalProject: Story = {
  args: {
    title: personalProject.title,
    headingAs: 'h2',
    text: personalProject.text,
    contributionText: personalProject.contributionText,
    tags: personalProject.tags,
  },
};

const libraries = projects.find((project) => project.title === 'TypeScript libraries')!;

export const WithList: Story = {
  args: {
    title: libraries.title,
    headingAs: 'h2',
    text: libraries.text,
    contributionText: libraries.contributionText,
    tags: libraries.tags,
  },
};

const integration = EXPERIENCE_SECTIONS.flatMap((section) => section.projects).find(
  (project) => project.title === 'Oracle Eloqua to mobile messaging integration',
)!;

export const LongExperience: Story = {
  args: {
    title: integration.title,
    headingAs: 'h3',
    text: integration.text,
    contributionText: integration.contributionText,
    tags: integration.tags,
  },
};

export const LinkedHeading: Story = {
  args: { ...LongExperience.args, titleHref: '#oracle-eloqua-messaging' },
  decorators: [
    (Story) => (
      <MemoryRouter>
        <Story />
      </MemoryRouter>
    ),
  ],
};
