import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe } from 'jest-axe';
import { Button } from '../Button';

describe('Button', () => {
  describe('variants', () => {
    it('renders primary variant', () => {
      render(<Button variant="primary">Opslaan</Button>);
      expect(screen.getByRole('button', { name: 'Opslaan' })).toBeInTheDocument();
    });

    it('renders secondary variant', () => {
      render(<Button variant="secondary">Annuleren</Button>);
      expect(screen.getByRole('button', { name: 'Annuleren' })).toBeInTheDocument();
    });

    it('renders ghost variant', () => {
      render(<Button variant="ghost">Meer</Button>);
      expect(screen.getByRole('button', { name: 'Meer' })).toBeInTheDocument();
    });

    it('renders danger variant', () => {
      render(<Button variant="danger">Verwijderen</Button>);
      expect(screen.getByRole('button', { name: 'Verwijderen' })).toBeInTheDocument();
    });
  });

  describe('sizes', () => {
    it.each(['sm', 'md', 'lg'] as const)('renders size %s', (size) => {
      render(<Button size={size}>Knop</Button>);
      expect(screen.getByRole('button', { name: 'Knop' })).toBeInTheDocument();
    });
  });

  describe('loading state', () => {
    it('shows loading spinner and disables button', () => {
      render(<Button loading>Verzenden</Button>);
      const btn = screen.getByRole('button', { name: 'Verzenden' });
      expect(btn).toBeDisabled();
      expect(btn).toHaveAttribute('aria-disabled', 'true');
      // spinner present
      expect(btn.querySelector('[aria-hidden="true"]')).toBeInTheDocument();
    });

    it('hides icons during loading', () => {
      const icon = <span data-testid="icon">→</span>;
      render(<Button loading leftIcon={icon}>Laden</Button>);
      expect(screen.queryByTestId('icon')).not.toBeInTheDocument();
    });
  });

  describe('disabled state', () => {
    it('is disabled when disabled prop is set', () => {
      render(<Button disabled>Uitgeschakeld</Button>);
      expect(screen.getByRole('button', { name: 'Uitgeschakeld' })).toBeDisabled();
    });

    it('does not fire onClick when disabled', async () => {
      const user = userEvent.setup();
      const onClick = jest.fn();
      render(<Button disabled onClick={onClick}>Klik mij</Button>);
      await user.click(screen.getByRole('button', { name: 'Klik mij' }));
      expect(onClick).not.toHaveBeenCalled();
    });
  });

  describe('onClick callback', () => {
    it('fires onClick when clicked', async () => {
      const user = userEvent.setup();
      const onClick = jest.fn();
      render(<Button onClick={onClick}>Klik mij</Button>);
      await user.click(screen.getByRole('button', { name: 'Klik mij' }));
      expect(onClick).toHaveBeenCalledTimes(1);
    });

    it('is keyboard accessible (Enter)', async () => {
      const user = userEvent.setup();
      const onClick = jest.fn();
      render(<Button onClick={onClick}>Enter test</Button>);
      screen.getByRole('button', { name: 'Enter test' }).focus();
      await user.keyboard('{Enter}');
      expect(onClick).toHaveBeenCalledTimes(1);
    });
  });

  describe('icons', () => {
    it('renders leftIcon', () => {
      render(<Button leftIcon={<span data-testid="left">◀</span>}>Met icon</Button>);
      expect(screen.getByTestId('left')).toBeInTheDocument();
    });

    it('renders rightIcon', () => {
      render(<Button rightIcon={<span data-testid="right">▶</span>}>Met icon</Button>);
      expect(screen.getByTestId('right')).toBeInTheDocument();
    });
  });

  describe('accessibility', () => {
    it('has no axe violations (primary)', async () => {
      const { container } = render(<Button>Toegankelijk</Button>);
      expect(await axe(container)).toHaveNoViolations();
    });

    it('has no axe violations (disabled)', async () => {
      const { container } = render(<Button disabled>Uitgeschakeld</Button>);
      expect(await axe(container)).toHaveNoViolations();
    });

    it('has no axe violations (loading)', async () => {
      const { container } = render(<Button loading>Laden</Button>);
      expect(await axe(container)).toHaveNoViolations();
    });
  });
});
