import { render, screen } from '@testing-library/react';
import { axe } from 'jest-axe';
import { Card, CardHeader, CardBody, CardFooter } from '../Card';

describe('Card', () => {
  describe('variants', () => {
    it.each(['default', 'elevated', 'outlined', 'accent'] as const)(
      'renders variant %s without errors',
      (variant) => {
        render(<Card variant={variant}>Inhoud</Card>);
        expect(screen.getByText('Inhoud')).toBeInTheDocument();
      },
    );
  });

  describe('padding', () => {
    it.each(['none', 'sm', 'md', 'lg'] as const)(
      'renders padding %s without errors',
      (padding) => {
        render(<Card padding={padding}>Inhoud</Card>);
        expect(screen.getByText('Inhoud')).toBeInTheDocument();
      },
    );
  });

  describe('as prop (semantic HTML)', () => {
    it('renders as div by default', () => {
      const { container } = render(<Card>Inhoud</Card>);
      expect(container.querySelector('div')).toBeInTheDocument();
    });

    it('renders as article', () => {
      const { container } = render(<Card as="article">Artikel</Card>);
      expect(container.querySelector('article')).toBeInTheDocument();
    });

    it('renders as section', () => {
      const { container } = render(<Card as="section">Sectie</Card>);
      expect(container.querySelector('section')).toBeInTheDocument();
    });

    it('renders as li', () => {
      const { container } = render(
        <ul>
          <Card as="li">Item</Card>
        </ul>,
      );
      expect(container.querySelector('li')).toBeInTheDocument();
    });
  });

  describe('CardHeader', () => {
    it('renders title', () => {
      render(<CardHeader title="Mijn kaart" />);
      expect(screen.getByText('Mijn kaart')).toBeInTheDocument();
    });

    it('renders description when provided', () => {
      render(<CardHeader title="Titel" description="Omschrijving" />);
      expect(screen.getByText('Omschrijving')).toBeInTheDocument();
    });

    it('does not render description when not provided', () => {
      render(<CardHeader title="Titel" />);
      expect(screen.queryByText('Omschrijving')).not.toBeInTheDocument();
    });

    it('renders action slot', () => {
      render(
        <CardHeader title="Titel" action={<button>Actie</button>} />,
      );
      expect(screen.getByRole('button', { name: 'Actie' })).toBeInTheDocument();
    });
  });

  describe('CardBody', () => {
    it('renders children', () => {
      render(<CardBody>Lichaamstekst</CardBody>);
      expect(screen.getByText('Lichaamstekst')).toBeInTheDocument();
    });
  });

  describe('CardFooter', () => {
    it('renders children', () => {
      render(<CardFooter>Footer inhoud</CardFooter>);
      expect(screen.getByText('Footer inhoud')).toBeInTheDocument();
    });
  });

  describe('composition', () => {
    it('renders full card composition', () => {
      render(
        <Card as="article">
          <CardHeader title="Projecttitel" description="Een omschrijving" />
          <CardBody>Hoofdinhoud hier</CardBody>
          <CardFooter>
            <button>Meer info</button>
          </CardFooter>
        </Card>,
      );
      expect(screen.getByText('Projecttitel')).toBeInTheDocument();
      expect(screen.getByText('Een omschrijving')).toBeInTheDocument();
      expect(screen.getByText('Hoofdinhoud hier')).toBeInTheDocument();
      expect(screen.getByRole('button', { name: 'Meer info' })).toBeInTheDocument();
    });
  });

  describe('accessibility', () => {
    it('has no axe violations (default card)', async () => {
      const { container } = render(<Card>Inhoud</Card>);
      expect(await axe(container)).toHaveNoViolations();
    });

    it('has no axe violations (full composition)', async () => {
      const { container } = render(
        <Card as="article">
          <CardHeader title="Titel" description="Beschrijving" />
          <CardBody>Inhoud</CardBody>
          <CardFooter><span>Footer</span></CardFooter>
        </Card>,
      );
      expect(await axe(container)).toHaveNoViolations();
    });

    it('has no axe violations (with action button)', async () => {
      const { container } = render(
        <Card>
          <CardHeader title="Kaart" action={<button>Bewerken</button>} />
        </Card>,
      );
      expect(await axe(container)).toHaveNoViolations();
    });
  });
});
