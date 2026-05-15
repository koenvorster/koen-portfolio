import type { Meta, StoryObj } from '@storybook/nextjs';
import { ThemeToggle } from '@/components/common/ThemeToggle';
import { ThemeProvider } from 'next-themes';
import React from 'react';

const meta = {
  title: 'Common/ThemeToggle',
  component: ThemeToggle,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
} satisfies Meta<typeof ThemeToggle>;

export default meta;
type Story = StoryObj<typeof meta>;

export const DarkMode: Story = {
  decorators: [
    (Story) => (
      <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false} forcedTheme="dark">
        <div className="p-8 bg-gray-900 rounded-lg">
          <Story />
        </div>
      </ThemeProvider>
    ),
  ],
};

export const LightMode: Story = {
  decorators: [
    (Story) => (
      <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false} forcedTheme="light">
        <div className="p-8 bg-white rounded-lg border border-gray-200">
          <Story />
        </div>
      </ThemeProvider>
    ),
  ],
};
