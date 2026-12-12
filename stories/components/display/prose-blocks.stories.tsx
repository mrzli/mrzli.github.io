import { Card, ProseBlocks } from '@components';
import type { Meta, StoryObj } from '@storybook/react-vite';

const meta = {
  component: ProseBlocks,
  decorators: [
    (Story) => (
      <Card padding='large'>
        <Story />
      </Card>
    ),
  ],
} satisfies Meta<typeof ProseBlocks>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    blocks: [
      'The first paragraph introduces the topic in a sentence or two.',
      'The second paragraph continues it, separated by the standard paragraph spacing.',
    ],
  },
};

export const WithList: Story = {
  args: {
    blocks: [
      'A paragraph can introduce a list:',
      { items: ['The first item.', 'The second item, with a [link](https://example.com).'] },
      'Another paragraph can follow it.',
    ],
  },
};
