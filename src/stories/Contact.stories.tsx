import React from 'react';
import type { Meta, StoryObj, Decorator } from '@storybook/nextjs';
import { Contact } from '@/components/sections/Contact';

const withSuccessFetch: Decorator = (Story) => {
  global.fetch = async () =>
    new Response(JSON.stringify({ ok: true }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  return <Story />;
};

const withErrorFetch: Decorator = (Story) => {
  global.fetch = async () =>
    new Response(JSON.stringify({ error: 'Internal Server Error' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  return <Story />;
};

const meta = {
  title: 'Sections/Contact',
  component: Contact,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
  },
} satisfies Meta<typeof Contact>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithMSWSuccess: Story = {
  decorators: [withSuccessFetch],
};

export const WithMSWError: Story = {
  decorators: [withErrorFetch],
};
