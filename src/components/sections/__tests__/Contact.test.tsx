import React from 'react';
import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderWithProviders } from '@/tests/render-helpers';
import { checkA11y } from '@/tests/a11y-helpers';
import { Contact } from '../Contact';

jest.mock('framer-motion', () => ({
  motion: new Proxy({}, {
    get: (_target, prop) =>
      ({ children, ...rest }: { children?: React.ReactNode; [key: string]: unknown }) =>
        React.createElement(prop as string, rest, children),
  }),
  AnimatePresence: ({ children }: { children: React.ReactNode }) => <>{children}</>,
}));

const fillForm = async (user: ReturnType<typeof userEvent.setup>, overrides: Record<string, string> = {}) => {
  const fields = {
    name: 'Jan Janssen',
    email: 'jan@example.com',
    subject: 'Test onderwerp',
    message: 'Dit is een testbericht met voldoende tekst.',
    ...overrides,
  };
  await user.type(screen.getByPlaceholderText('Your Name'), fields.name);
  await user.type(screen.getByPlaceholderText('your@email.com'), fields.email);
  await user.type(screen.getByPlaceholderText('What is this about?'), fields.subject);
  await user.type(screen.getByPlaceholderText('Your message details...'), fields.message);
};

describe('Contact form — render', () => {
  it('renders all form fields', () => {
    renderWithProviders(<Contact />);
    expect(screen.getByPlaceholderText('Your Name')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('your@email.com')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('What is this about?')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Your message details...')).toBeInTheDocument();
  });

  it('renders the submit button', () => {
    renderWithProviders(<Contact />);
    expect(screen.getByRole('button', { name: /send message/i })).toBeInTheDocument();
  });

  it('submit button is enabled initially', () => {
    renderWithProviders(<Contact />);
    expect(screen.getByRole('button', { name: /send message/i })).not.toBeDisabled();
  });

  it('passes axe accessibility audit', async () => {
    const { container } = renderWithProviders(<Contact />);
    await checkA11y(container);
  });
});

describe('Contact form — validation', () => {
  it('shows name validation error on empty submit', async () => {
    const user = userEvent.setup();
    renderWithProviders(<Contact />);
    await user.click(screen.getByRole('button', { name: /send message/i }));
    await waitFor(() => {
      expect(screen.getByText(/name must be at least 2 characters/i)).toBeInTheDocument();
    });
  });

  it('shows email validation error on invalid email', async () => {
    const user = userEvent.setup();
    renderWithProviders(<Contact />);
    await user.type(screen.getByPlaceholderText('Your Name'), 'Jan');
    await user.type(screen.getByPlaceholderText('your@email.com'), 'not-an-email');
    await user.click(screen.getByRole('button', { name: /send message/i }));
    await waitFor(() => {
      expect(screen.getByText(/please enter a valid email/i)).toBeInTheDocument();
    });
  });

  it('shows message validation error on short message', async () => {
    const user = userEvent.setup();
    renderWithProviders(<Contact />);
    await user.type(screen.getByPlaceholderText('Your Name'), 'Jan');
    await user.type(screen.getByPlaceholderText('your@email.com'), 'jan@example.com');
    await user.type(screen.getByPlaceholderText('What is this about?'), 'Onderwerp');
    await user.type(screen.getByPlaceholderText('Your message details...'), 'Te kort');
    await user.click(screen.getByRole('button', { name: /send message/i }));
    await waitFor(() => {
      expect(screen.getByText(/message must be at least 10 characters/i)).toBeInTheDocument();
    });
  });
});

describe('Contact form — submission', () => {
  beforeEach(() => {
    global.fetch = jest.fn();
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('shows success message after successful submit', async () => {
    (global.fetch as jest.Mock).mockResolvedValueOnce({ ok: true });
    const user = userEvent.setup();
    renderWithProviders(<Contact />);
    await fillForm(user);
    await user.click(screen.getByRole('button', { name: /send message/i }));
    await waitFor(() => {
      expect(screen.getByText(/your message has been sent successfully/i)).toBeInTheDocument();
    });
  });

  it('clears form after successful submit', async () => {
    (global.fetch as jest.Mock).mockResolvedValueOnce({ ok: true });
    const user = userEvent.setup();
    renderWithProviders(<Contact />);
    await fillForm(user);
    await user.click(screen.getByRole('button', { name: /send message/i }));
    await waitFor(() => {
      expect(screen.getByText(/sent successfully/i)).toBeInTheDocument();
    });
    expect(screen.getByPlaceholderText('Your Name')).toHaveValue('');
  });

  it('shows error message when API returns error status', async () => {
    (global.fetch as jest.Mock).mockResolvedValueOnce({ ok: false, status: 500 });
    const user = userEvent.setup();
    renderWithProviders(<Contact />);
    await fillForm(user);
    await user.click(screen.getByRole('button', { name: /send message/i }));
    await waitFor(() => {
      expect(screen.getByText(/something went wrong/i)).toBeInTheDocument();
    });
  });

  it('shows error message when fetch throws', async () => {
    (global.fetch as jest.Mock).mockRejectedValueOnce(new Error('Network error'));
    const user = userEvent.setup();
    renderWithProviders(<Contact />);
    await fillForm(user);
    await user.click(screen.getByRole('button', { name: /send message/i }));
    await waitFor(() => {
      expect(screen.getByText(/something went wrong/i)).toBeInTheDocument();
    });
  });
});
