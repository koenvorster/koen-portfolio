import { cn } from '../cn';

describe('cn (classname utility)', () => {
  it('merges simple class strings', () => {
    expect(cn('foo', 'bar')).toBe('foo bar');
  });

  it('handles conditional class (truthy)', () => {
    expect(cn('base', true && 'active')).toBe('base active');
  });

  it('omits falsy conditionals', () => {
    expect(cn('base', false && 'hidden')).toBe('base');
  });

  it('resolves Tailwind conflicts — last wins', () => {
    expect(cn('p-2', 'p-4')).toBe('p-4');
    expect(cn('text-red-500', 'text-blue-500')).toBe('text-blue-500');
  });

  it('handles empty string inputs', () => {
    expect(cn('', 'foo')).toBe('foo');
  });

  it('handles undefined inputs', () => {
    expect(cn(undefined, 'foo')).toBe('foo');
  });

  it('handles object syntax', () => {
    expect(cn({ active: true, hidden: false })).toBe('active');
  });

  it('returns empty string when all inputs are falsy', () => {
    expect(cn(undefined, false, null)).toBe('');
  });
});
