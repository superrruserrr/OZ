// @vitest-environment node
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const jar = new Map<string, string>();
vi.mock('next/headers', () => ({
  cookies: () =>
    Promise.resolve({
      get: (name: string) => (jar.has(name) ? { name, value: jar.get(name) } : undefined),
      set: vi.fn(),
    }),
  headers: () =>
    Promise.resolve(new Headers({ 'x-forwarded-for': '198.51.100.4', 'user-agent': 'Test' })),
}));

const actions = await import('./actions');

const fetchMock = vi.fn<typeof fetch>();
const encode = (value: unknown) => Buffer.from(JSON.stringify(value)).toString('base64url');
const ACCESS = `${encode({ alg: 'EdDSA' })}.${encode({
  sub: 'user-1',
  exp: Math.floor(Date.now() / 1000) + 600,
})}.signature`;
const OZ_ID = 'OZ-CM-26-7K4M9Q-M';
const reply = (status: number, body?: unknown) =>
  new Response(body === undefined ? null : JSON.stringify(body), {
    status,
    headers: { 'content-type': 'application/json' },
  });
const urlOf = (index = 0): string => {
  const target = fetchMock.mock.calls[index]?.[0];
  return target instanceof URL ? target.href : typeof target === 'string' ? target : '';
};

beforeEach(() => {
  jar.clear();
  jar.set('__Host-oz_access', ACCESS);
  vi.stubGlobal('fetch', fetchMock);
  vi.stubEnv('API_URL', 'http://api.test');
});

afterEach(() => {
  fetchMock.mockReset();
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

describe('suppression de la fiche d’un enfant par son tuteur (lot 1.7d)', () => {
  it('demande relayée sur la fiche de l’enfant, ré-authentifiée', async () => {
    const pending = {
      requestedAt: '2026-12-15T10:00:00.000Z',
      scheduledFor: '2027-01-14T10:00:00.000Z',
    };
    fetchMock.mockResolvedValueOnce(reply(202, pending));
    await expect(
      actions.requestChildDeletion(OZ_ID, { password: 'mot de passe solide' }),
    ).resolves.toEqual({ ok: true, pending });
    expect(urlOf()).toBe(`http://api.test/players/${OZ_ID}/deletion`);
    expect(fetchMock.mock.calls[0]?.[1]?.method).toBe('POST');
  });

  it('OZ ID douteux : rien n’est envoyé', async () => {
    await expect(
      actions.requestChildDeletion('../account', { password: 'mot de passe solide' }),
    ).resolves.toEqual({ ok: false, error: 'invalid' });
    await expect(actions.cancelChildDeletion('a/b')).resolves.toEqual({
      ok: false,
      error: 'invalid',
    });
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('annulation, puis erreurs traduites sans le message de l’API', async () => {
    fetchMock.mockResolvedValueOnce(reply(204));
    await expect(actions.cancelChildDeletion(OZ_ID)).resolves.toEqual({ ok: true });
    expect(fetchMock.mock.calls[0]?.[1]?.method).toBe('DELETE');
    fetchMock.mockResolvedValueOnce(
      reply(409, { code: 'ACCOUNT_DELETION_PENDING', message: 'interne', requestId: 'r' }),
    );
    await expect(
      actions.requestChildDeletion(OZ_ID, { password: 'mot de passe solide' }),
    ).resolves.toEqual({ ok: false, error: 'pending' });
    fetchMock.mockResolvedValueOnce(
      reply(404, { code: 'NOT_FOUND', message: 'interne', requestId: 'r' }),
    );
    await expect(
      actions.requestChildDeletion(OZ_ID, { password: 'mot de passe solide' }),
    ).resolves.toEqual({ ok: false, error: 'childNotFound' });
  });
});
