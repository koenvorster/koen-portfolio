import type { Meta, StoryObj } from '@storybook/nextjs';
import { Footer } from '@/components/common/Footer';

const meta = {
  title: 'Common/Footer',
  component: Footer,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    nextjs: {
      appDirectory: true,
    },
  },
} satisfies Meta<typeof Footer>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
