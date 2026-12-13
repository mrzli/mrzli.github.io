import { Card, Subsection } from '@components';
import type { Meta, StoryObj } from '@storybook/react-vite';

const meta = {
  component: Subsection,
  decorators: [
    (Story) => (
      <Card padding='large'>
        <Story />
      </Card>
    ),
  ],
} satisfies Meta<typeof Subsection>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    title: 'Quality controls',
    blocks: [
      'Each project states which checks each kind of change requires.',
      'Changes are reviewed before they are merged.',
    ],
  },
};

export const WithPeriod: Story = {
  args: {
    title: 'Directing an agent',
    period: 'Before 2023',
    blocks: [
      'I guided the agent explicitly, telling it what to build and how, and it wrote the code.',
    ],
  },
};

export const SplitWithPeriod: Story = {
  args: {
    title: 'Directing an agent',
    period: 'First half of 2026',
    split: true,
    blocks: [
      'I guided the agent explicitly, telling it what to build and how, and it wrote the code.',
      'Each change was reviewed before it was merged.',
    ],
  },
};

export const SplitWithList: Story = {
  args: {
    title: 'The problem',
    split: true,
    blocks: [
      {
        items: [
          'Setting up a computer by hand took a long time.',
          'A lost computer could cost data and setup time.',
          'Several computers had to be kept in sync.',
        ],
      },
    ],
  },
};
