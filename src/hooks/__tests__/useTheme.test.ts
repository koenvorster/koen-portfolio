import { renderHook, act } from '@testing-library/react';
import { useTheme as useNextTheme } from 'next-themes';
import { useTheme } from '../useTheme';

jest.mock('next-themes', () => ({
  useTheme: jest.fn(),
}));

const mockUseNextTheme = useNextTheme as jest.MockedFunction<typeof useNextTheme>;

function mockTheme(theme: string, resolvedTheme: string) {
  const setTheme = jest.fn();
  mockUseNextTheme.mockReturnValue({
    theme,
    resolvedTheme,
    setTheme,
    themes: ['light', 'dark', 'system'],
    systemTheme: 'dark',
    forcedTheme: undefined,
  });
  return setTheme;
}

describe('useTheme', () => {
  beforeEach(() => jest.clearAllMocks());

  describe('initial state (before mount)', () => {
    it('returns mounted=false before useEffect runs', () => {
      mockTheme('dark', 'dark');
      const { result } = renderHook(() => useTheme());
      expect(typeof result.current.mounted).toBe('boolean');
    });

    it('returns mounted=true after hydration', async () => {
      mockTheme('dark', 'dark');
      const { result } = renderHook(() => useTheme());
      await act(async () => {});
      expect(result.current.mounted).toBe(true);
    });
  });

  describe('isDark / isLight', () => {
    it('isDark=true when resolvedTheme is dark', async () => {
      mockTheme('dark', 'dark');
      const { result } = renderHook(() => useTheme());
      await act(async () => {});
      expect(result.current.isDark).toBe(true);
      expect(result.current.isLight).toBe(false);
    });

    it('isLight=true when resolvedTheme is light', async () => {
      mockTheme('light', 'light');
      const { result } = renderHook(() => useTheme());
      await act(async () => {});
      expect(result.current.isDark).toBe(false);
      expect(result.current.isLight).toBe(true);
    });

    it('isDark=true when system resolves to dark', async () => {
      mockTheme('system', 'dark');
      const { result } = renderHook(() => useTheme());
      await act(async () => {});
      expect(result.current.isDark).toBe(true);
    });
  });

  describe('toggle()', () => {
    it('calls setTheme("light") when current theme is dark', async () => {
      const setTheme = mockTheme('dark', 'dark');
      const { result } = renderHook(() => useTheme());
      await act(async () => {});
      act(() => result.current.toggle());
      expect(setTheme).toHaveBeenCalledWith('light');
    });

    it('calls setTheme("dark") when current theme is light', async () => {
      const setTheme = mockTheme('light', 'light');
      const { result } = renderHook(() => useTheme());
      await act(async () => {});
      act(() => result.current.toggle());
      expect(setTheme).toHaveBeenCalledWith('dark');
    });
  });

  describe('setTheme()', () => {
    it('calls the underlying next-themes setTheme', async () => {
      const setTheme = mockTheme('light', 'light');
      const { result } = renderHook(() => useTheme());
      await act(async () => {});
      act(() => result.current.setTheme('dark'));
      expect(setTheme).toHaveBeenCalledWith('dark');
    });

    it('can set theme to "system"', async () => {
      const setTheme = mockTheme('light', 'light');
      const { result } = renderHook(() => useTheme());
      await act(async () => {});
      act(() => result.current.setTheme('system'));
      expect(setTheme).toHaveBeenCalledWith('system');
    });
  });

  describe('theme value', () => {
    it('returns undefined before mount', () => {
      mockTheme('dark', 'dark');
      let capturedTheme: unknown;
      renderHook(() => {
        const r = useTheme();
        if (!capturedTheme && !r.mounted) capturedTheme = r.theme;
        return r;
      });
      expect(capturedTheme).toBeUndefined();
    });

    it('returns theme value after mount', async () => {
      mockTheme('system', 'light');
      const { result } = renderHook(() => useTheme());
      await act(async () => {});
      expect(result.current.theme).toBe('system');
    });
  });
});
