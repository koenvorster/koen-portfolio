import type { Meta, StoryObj } from '@storybook/nextjs';
import { Navbar } from '@/components/common/Navbar';

const meta = {
  title: 'Common/Navbar',
  component: Navbar,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    nextjs: {
      appDirectory: true,
      navigation: {
        pathname: '/',
      },
    },
  },
} satisfies Meta<typeof Navbar>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Unauthenticated visitor — no user session */
export const Unauthenticated: Story = {
  parameters: {
    nextauth: {
      session: null,
    },
  },
};

/** Authenticated user — shows admin link */
export const Authenticated: Story = {
  parameters: {
    nextauth: {
      session: {
        user: { name: 'Koen Vorsters', email: 'koen@example.com' },
        expires: '9999-12-31',
      },
    },
  },
};

/** Mobile viewport — hamburger menu visible */
export const Mobile: Story = {
  parameters: {
    viewport: {
      defaultViewport: 'mobile1',
    },
    nextauth: {
      session: null,
    },
  },
};
