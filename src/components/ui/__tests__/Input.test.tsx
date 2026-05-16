import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe } from 'jest-axe';
import { Input } from '../Input';

describe('Input', () => {
  describe('rendering', () => {
    it('renders without label', () => {
      render(<Input placeholder="Zoek..." />);
      expect(screen.getByPlaceholderText('Zoek...')).toBeInTheDocument();
    });

    it('renders with label and associates it via htmlFor', () => {
      render(<Input id="naam" label="Naam" />);
      const input = screen.getByLabelText('Naam');
      expect(input).toBeInTheDocument();
      expect(input).toHaveAttribute('id', 'naam');
    });

    it('auto-generates id from label when no id provided', () => {
      render(<Input label="E-mailadres" />);
      const input = screen.getByLabelText('E-mailadres');
      expect(input).toHaveAttribute('id', 'e-mailadres');
    });

    it('shows required asterisk when required', () => {
      render(<Input label="Naam" required />);
      expect(screen.getByText('*')).toBeInTheDocument();
    });
  });

  describe('error state', () => {
    it('shows error message with role=alert', () => {
      render(<Input id="email" label="E-mail" error="Ongeldig e-mailadres" />);
      const alert = screen.getByRole('alert');
      expect(alert).toHaveTextContent('Ongeldig e-mailadres');
    });

    it('sets aria-invalid on input when error is present', () => {
      render(<Input id="email" error="Verplicht veld" />);
      expect(screen.getByRole('textbox')).toHaveAttribute('aria-invalid', 'true');
    });

    it('links error via aria-describedby', () => {
      render(<Input id="email" label="E-mail" error="Fout" />);
      const input = screen.getByLabelText('E-mail');
      expect(input).toHaveAttribute('aria-describedby', 'email-error');
    });
  });

  describe('hint', () => {
    it('shows hint text', () => {
      render(<Input id="pw" label="Wachtwoord" hint="Minimaal 8 tekens" />);
      expect(screen.getByText('Minimaal 8 tekens')).toBeInTheDocument();
    });

    it('hides hint when error is present', () => {
      render(<Input id="pw" hint="Tip" error="Fout" />);
      expect(screen.queryByText('Tip')).not.toBeInTheDocument();
    });
  });

  describe('addons', () => {
    it('renders leftAddon', () => {
      render(<Input id="search" leftAddon={<span data-testid="left-icon">🔍</span>} />);
      expect(screen.getByTestId('left-icon')).toBeInTheDocument();
    });

    it('renders rightAddon', () => {
      render(<Input id="pw" rightAddon={<span data-testid="right-icon">👁</span>} />);
      expect(screen.getByTestId('right-icon')).toBeInTheDocument();
    });
  });

  describe('disabled state', () => {
    it('is disabled when disabled prop is set', () => {
      render(<Input label="Naam" disabled />);
      expect(screen.getByLabelText('Naam')).toBeDisabled();
    });
  });

  describe('user interaction', () => {
    it('accepts typed input', async () => {
      const user = userEvent.setup();
      render(<Input id="naam" label="Naam" />);
      const input = screen.getByLabelText('Naam');
      await user.type(input, 'Koen');
      expect(input).toHaveValue('Koen');
    });
  });

  describe('accessibility', () => {
    it('has no axe violations (default)', async () => {
      const { container } = render(<Input id="naam" label="Naam" />);
      expect(await axe(container)).toHaveNoViolations();
    });

    it('has no axe violations (with error)', async () => {
      const { container } = render(<Input id="email" label="E-mail" error="Ongeldig" />);
      expect(await axe(container)).toHaveNoViolations();
    });

    it('has no axe violations (required)', async () => {
      const { container } = render(<Input id="naam" label="Naam" required />);
      expect(await axe(container)).toHaveNoViolations();
    });
  });
});
