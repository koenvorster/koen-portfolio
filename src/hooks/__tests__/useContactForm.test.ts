import { renderHook, act } from '@testing-library/react';
import { useContactForm } from '../useContactForm';

const mockFetch = jest.fn();
global.fetch = mockFetch;

const okResponse = { ok: true, status: 200 } as unknown as Response;
const errorResponse = { ok: false, status: 500 } as unknown as Response;

describe('useContactForm', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('initial state', () => {
    it('starts with idle submitStatus', () => {
      const { result } = renderHook(() => useContactForm());
      expect(result.current.submitStatus).toBe('idle');
    });

    it('starts with isSubmitting=false', () => {
      const { result } = renderHook(() => useContactForm());
      expect(result.current.isSubmitting).toBe(false);
    });

    it('exposes form with register, handleSubmit, reset', () => {
      const { result } = renderHook(() => useContactForm());
      expect(typeof result.current.form.register).toBe('function');
      expect(typeof result.current.form.handleSubmit).toBe('function');
      expect(typeof result.current.form.reset).toBe('function');
    });
  });

  describe('successful submission', () => {
    it('sets isSubmitting=true during submission', async () => {
      let resolveRequest: (value: Response) => void;
      const pending = new Promise<Response>((res) => { resolveRequest = res; });
      mockFetch.mockReturnValueOnce(pending);

      const { result } = renderHook(() => useContactForm());

      act(() => {
        result.current.onSubmit({
          name: 'Koen', email: 'koen@test.be',
          subject: 'Test onderwerp', message: 'Dit is een testbericht met voldoende tekens.',
        });
      });

      expect(result.current.isSubmitting).toBe(true);

      await act(async () => {
        resolveRequest!(okResponse);
        await pending;
      });
    });

    it('sets submitStatus="success" on 200 response', async () => {
      mockFetch.mockResolvedValueOnce(okResponse);
      const { result } = renderHook(() => useContactForm());

      await act(async () => {
        await result.current.onSubmit({
          name: 'Koen', email: 'koen@test.be',
          subject: 'Test onderwerp', message: 'Dit is een testbericht met voldoende tekens.',
        });
      });

      expect(result.current.submitStatus).toBe('success');
      expect(result.current.isSubmitting).toBe(false);
    });

    it('calls /api/contact with POST and JSON body', async () => {
      mockFetch.mockResolvedValueOnce(okResponse);
      const { result } = renderHook(() => useContactForm());
      const data = {
        name: 'Koen', email: 'koen@test.be',
        subject: 'Test onderwerp', message: 'Dit is een testbericht met voldoende tekens.', website: '',
      };

      await act(async () => { await result.current.onSubmit(data); });

      expect(mockFetch).toHaveBeenCalledWith('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
    });

    it('resets form fields after successful submission', async () => {
      mockFetch.mockResolvedValueOnce(okResponse);
      const { result } = renderHook(() => useContactForm());

      await act(async () => {
        await result.current.onSubmit({
          name: 'Koen', email: 'koen@test.be',
          subject: 'Test onderwerp', message: 'Dit is een testbericht met voldoende tekens.',
        });
      });

      expect(result.current.form.getValues().name).toBe('');
    });
  });

  describe('error handling', () => {
    it('sets submitStatus="error" on non-200 response', async () => {
      mockFetch.mockResolvedValueOnce(errorResponse);
      const { result } = renderHook(() => useContactForm());

      await act(async () => {
        await result.current.onSubmit({
          name: 'Koen', email: 'koen@test.be',
          subject: 'Test onderwerp', message: 'Dit is een testbericht met voldoende tekens.',
        });
      });

      expect(result.current.submitStatus).toBe('error');
      expect(result.current.isSubmitting).toBe(false);
    });

    it('sets submitStatus="error" on network failure', async () => {
      mockFetch.mockRejectedValueOnce(new Error('Network error'));
      const { result } = renderHook(() => useContactForm());

      await act(async () => {
        await result.current.onSubmit({
          name: 'Koen', email: 'koen@test.be',
          subject: 'Test onderwerp', message: 'Dit is een testbericht met voldoende tekens.',
        });
      });

      expect(result.current.submitStatus).toBe('error');
      expect(result.current.isSubmitting).toBe(false);
    });

    it('sets isSubmitting=false even after error', async () => {
      mockFetch.mockRejectedValueOnce(new Error('timeout'));
      const { result } = renderHook(() => useContactForm());

      await act(async () => {
        await result.current.onSubmit({
          name: 'Koen', email: 'koen@test.be',
          subject: 'Test onderwerp', message: 'Dit is een testbericht met voldoende tekens.',
        });
      });

      expect(result.current.isSubmitting).toBe(false);
    });
  });

  describe('resetForm()', () => {
    it('resets submitStatus back to idle', async () => {
      mockFetch.mockResolvedValueOnce(okResponse);
      const { result } = renderHook(() => useContactForm());

      await act(async () => {
        await result.current.onSubmit({
          name: 'Koen', email: 'koen@test.be',
          subject: 'Test onderwerp', message: 'Dit is een testbericht met voldoende tekens.',
        });
      });

      expect(result.current.submitStatus).toBe('success');
      act(() => result.current.resetForm());
      expect(result.current.submitStatus).toBe('idle');
    });

    it('resets form fields to defaults', async () => {
      mockFetch.mockResolvedValueOnce(errorResponse);
      const { result } = renderHook(() => useContactForm());

      await act(async () => {
        await result.current.onSubmit({
          name: 'Koen', email: 'koen@test.be',
          subject: 'Test onderwerp', message: 'Dit is een testbericht met voldoende tekens.',
        });
      });

      act(() => result.current.resetForm());
      expect(result.current.form.getValues().website).toBe('');
    });
  });

  describe('contactSchema validation', () => {
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const { contactSchema } = require('../useContactForm');

    it('requires name minimum 2 chars', () => {
      const r = contactSchema.safeParse({ name: 'K', email: 'a@b.com', subject: 'Onderw', message: 'Langere tekst hier.' });
      expect(r.success).toBe(false);
    });

    it('requires valid email', () => {
      const r = contactSchema.safeParse({ name: 'Koen', email: 'geen-email', subject: 'Onderw', message: 'Langere tekst hier.' });
      expect(r.success).toBe(false);
    });

    it('requires subject minimum 5 chars', () => {
      const r = contactSchema.safeParse({ name: 'Koen', email: 'koen@test.be', subject: 'Hi', message: 'Langere tekst hier.' });
      expect(r.success).toBe(false);
    });

    it('requires message minimum 10 chars', () => {
      const r = contactSchema.safeParse({ name: 'Koen', email: 'koen@test.be', subject: 'Goed onderwerp', message: 'Kort' });
      expect(r.success).toBe(false);
    });

    it('accepts valid data including optional website', () => {
      const r = contactSchema.safeParse({ name: 'Koen', email: 'koen@test.be', subject: 'Goed onderwerp', message: 'Dit is een lang genoeg bericht.', website: 'https://koen.dev' });
      expect(r.success).toBe(true);
    });
  });
});
