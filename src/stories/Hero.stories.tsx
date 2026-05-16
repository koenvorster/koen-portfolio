import type { Meta, StoryObj } from '@storybook/nextjs';
import { HeroClient } from '@/components/sections/HeroClient';

const meta = {
  title: 'Sections/Hero',
  component: HeroClient,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
  },
} satisfies Meta<typeof HeroClient>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const DarkMode: Story = {
  globals: {
    theme: 'dark',
  },
  parameters: {
    backgrounds: {
      default: 'dark',
    },
  },
};
