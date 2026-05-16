import React from 'react';
import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderWithProviders } from '@/tests/render-helpers';
import { checkA11y } from '@/tests/a11y-helpers';
import { Contact } from '../Contact';

jest.mock('next/image', () => ({
  __esModule: true,
  default: ({ src, alt, ...props }: { src: string; alt: string; [key: string]: unknown }) => (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src} alt={alt} {...props} />
  ),
}));

jest.mock('framer-motion', () => require('@/tests/mocks/framer-motion'));

const NL = {
  namePlaceholder: 'Jouw naam',
  emailPlaceholder: 'jouw@email.com',
  subjectPlaceholder: 'Waarover gaat dit?',
  messagePlaceholder: 'Vertel wat meer over je project of vraag...',
  sendButton: 'Verstuur bericht',
  nameError: /naam moet minstens 2 tekens bevatten/i,
  emailError: /geef een geldig e-mailadres op/i,
  messageError: /bericht moet minstens 10 tekens bevatten/i,
  successMessage: /je bericht werd succesvol verzonden/i,
  errorMessage: /er liep iets mis/i,
  mapTitle: /google maps locatie van koen vorsters/i,
};

const fillForm = async (user: ReturnType<typeof userEvent.setup>, overrides: Record<string, string> = {}) => {
  const fields = {
    name: 'Jan Janssen',
    email: 'jan@example.com',
    subject: 'Test onderwerp',
    message: 'Dit is een testbericht met voldoende tekst.',
    ...overrides,
  };
  await user.type(screen.getByPlaceholderText(NL.namePlaceholder), fields.name);
  await user.type(screen.getByPlaceholderText(NL.emailPlaceholder), fields.email);
  await user.type(screen.getByPlaceholderText(NL.subjectPlaceholder), fields.subject);
  await user.type(screen.getByPlaceholderText(NL.messagePlaceholder), fields.message);
};

describe('Contact form — render', () => {
  it('renders all form fields', () => {
    renderWithProviders(<Contact />);
    expect(screen.getByPlaceholderText(NL.namePlaceholder)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(NL.emailPlaceholder)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(NL.subjectPlaceholder)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(NL.messagePlaceholder)).toBeInTheDocument();
    expect(screen.getByLabelText('Website')).toBeInTheDocument();
    expect(screen.getByAltText(/architectuur en ai systeemvisualisatie/i)).toBeInTheDocument();
    expect(screen.getByTitle(NL.mapTitle)).toBeInTheDocument();
  });

  it('renders the submit button', () => {
    renderWithProviders(<Contact />);
    expect(screen.getByRole('button', { name: NL.sendButton })).toBeInTheDocument();
  });

  it('submit button is enabled initially', () => {
    renderWithProviders(<Contact />);
    expect(screen.getByRole('button', { name: NL.sendButton })).not.toBeDisabled();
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
    await user.click(screen.getByRole('button', { name: NL.sendButton }));
    await waitFor(() => {
      expect(screen.getByText(NL.nameError)).toBeInTheDocument();
    });
  });

  it('shows email validation error on invalid email', async () => {
    const user = userEvent.setup();
    renderWithProviders(<Contact />);
    await user.type(screen.getByPlaceholderText(NL.namePlaceholder), 'Jan');
    await user.type(screen.getByPlaceholderText(NL.emailPlaceholder), 'not-an-email');
    await user.click(screen.getByRole('button', { name: NL.sendButton }));
    await waitFor(() => {
      expect(screen.getByText(NL.emailError)).toBeInTheDocument();
    });
  });

  it('shows message validation error on short message', async () => {
    const user = userEvent.setup();
    renderWithProviders(<Contact />);
    await user.type(screen.getByPlaceholderText(NL.namePlaceholder), 'Jan');
    await user.type(screen.getByPlaceholderText(NL.emailPlaceholder), 'jan@example.com');
    await user.type(screen.getByPlaceholderText(NL.subjectPlaceholder), 'Onderwerp');
    await user.type(screen.getByPlaceholderText(NL.messagePlaceholder), 'Te kort');
    await user.click(screen.getByRole('button', { name: NL.sendButton }));
    await waitFor(() => {
      expect(screen.getByText(NL.messageError)).toBeInTheDocument();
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
    await user.click(screen.getByRole('button', { name: NL.sendButton }));
    await waitFor(() => {
      expect(screen.getByText(NL.successMessage)).toBeInTheDocument();
    });

    expect(global.fetch).toHaveBeenCalledWith(
      '/api/contact',
      expect.objectContaining({
        method: 'POST',
        body: JSON.stringify({
          name: 'Jan Janssen',
          email: 'jan@example.com',
          subject: 'Test onderwerp',
          message: 'Dit is een testbericht met voldoende tekst.',
          website: '',
        }),
      })
    );
  });

  it('clears form after successful submit', async () => {
    (global.fetch as jest.Mock).mockResolvedValueOnce({ ok: true });
    const user = userEvent.setup();
    renderWithProviders(<Contact />);
    await fillForm(user);
    await user.click(screen.getByRole('button', { name: NL.sendButton }));
    await waitFor(() => {
      expect(screen.getByText(NL.successMessage)).toBeInTheDocument();
    });
    expect(screen.getByPlaceholderText(NL.namePlaceholder)).toHaveValue('');
  });

  it('shows error message when API returns error status', async () => {
    (global.fetch as jest.Mock).mockResolvedValueOnce({ ok: false, status: 500 });
    const user = userEvent.setup();
    renderWithProviders(<Contact />);
    await fillForm(user);
    await user.click(screen.getByRole('button', { name: NL.sendButton }));
    await waitFor(() => {
      expect(screen.getByText(NL.errorMessage)).toBeInTheDocument();
    });
  });

  it('shows error message when fetch throws', async () => {
    (global.fetch as jest.Mock).mockRejectedValueOnce(new Error('Network error'));
    const user = userEvent.setup();
    renderWithProviders(<Contact />);
    await fillForm(user);
    await user.click(screen.getByRole('button', { name: NL.sendButton }));
    await waitFor(() => {
      expect(screen.getByText(NL.errorMessage)).toBeInTheDocument();
    });
  });
});
