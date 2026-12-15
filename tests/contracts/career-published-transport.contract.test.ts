// @vitest-environment node
import { EventEmitter } from 'node:events';
import { Readable } from 'node:stream';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { publishedCareerPage } from '@/tests/fixtures/career-page/publishedCareerPage';

const get = vi.hoisted(() => vi.fn());
vi.mock('node:https', async importOriginal => ({
  ...await importOriginal<typeof import('node:https')>(),
  get,
}));

beforeEach(() => {
  vi.stubEnv('CAREER_PAGE_CORPUS', undefined);
  get.mockReset();
});
afterEach(() => vi.unstubAllEnvs());

function reset() {
  const request = Object.assign(new EventEmitter(), { setTimeout: vi.fn() });
  queueMicrotask(() => request.emit('error', Object.assign(new Error('socket hang up'), { code: 'ECONNRESET' })));
  return request;
}

function respond(statusCode: number, body: string) {
  return (_url: URL, _options: unknown, callback: (response: Readable) => void) => {
    const response = Object.assign(Readable.from([body]), { statusCode, headers: {} });
    queueMicrotask(() => callback(response));
    return Object.assign(new EventEmitter(), { setTimeout: vi.fn() });
  };
}

it('reads the same published page after one reset', async () => {
  get.mockImplementationOnce(reset).mockImplementationOnce(respond(200, '{"career_page":{"locale":"en"}}'));
  await expect(publishedCareerPage('en')).resolves.toEqual({ locale: 'en' });
  expect(get).toHaveBeenCalledTimes(2);
  expect(get.mock.calls[1][0]).toBe(get.mock.calls[0][0]);
});

it('propagates a second reset', async () => {
  get.mockImplementation(reset);
  await expect(publishedCareerPage('en')).rejects.toMatchObject({ code: 'ECONNRESET' });
  expect(get).toHaveBeenCalledTimes(2);
});

it.each([[503, '{}'], [200, '{'], [200, '{}']] as const)('does not retry a %i response with %s', async (status, body) => {
  get.mockImplementation(respond(status, body));
  await expect(publishedCareerPage('en')).rejects.toThrow();
  expect(get).toHaveBeenCalledTimes(1);
});
