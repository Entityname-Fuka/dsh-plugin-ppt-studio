// @vitest-environment node
import http from 'node:http';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import JSZip from 'jszip';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import {
  DeckEngine,
  MAX_AI_EDIT_HISTORY,
  createEmptyDeck,
  exportDeckToPptxBuffer,
  sanitizeSvgMarkup,
} from '../src/core/index';
import { DeckRegistry } from '../src/server/dsh-compat';
import { PPT_STUDIO_API_PREFIX, registerPptStudioRoutes } from '../src/server/routes';

describe('SVG XSS sanitization', () => {
  it('strips script, foreignObject, event handlers, and javascript: URLs while preserving safe SVG', () => {
    const dirty = [
      '<rect x="0" y="0" width="100" height="50" fill="#1d4ed8" onclick="alert(1)" />',
      '<script>alert("xss")</script>',
      '<foreignObject><body><img src=x onerror=alert(2)></body></foreignObject>',
      '<a href="javascript:alert(3)" xlink:href="JaVaScRiPt:alert(4)"><circle cx="20" cy="20" r="10" onload="evil()" /></a>',
      '<path d="M0 0 L10 10" style="fill:red; background:url(javascript:alert(5)); width:expression(1)" />',
    ].join('');

    const clean = sanitizeSvgMarkup(dirty);
    expect(clean).toContain('<rect');
    expect(clean).toContain('<circle');
    expect(clean).toContain('<path');
    expect(clean).not.toMatch(/<script/i);
    expect(clean).not.toMatch(/<foreignObject/i);
    expect(clean).not.toMatch(/on(?:click|error|load)\s*=/i);
    expect(clean).not.toMatch(/javascript:/i);
    expect(clean).not.toMatch(/expression\s*\(/i);
  });
});

describe('AI Edit History cap & sidecar stripping', () => {
  it('caps ai_edits to MAX_AI_EDIT_HISTORY and strips ai_edits from exported .pptx sidecar', async () => {
    const engine = new DeckEngine(createEmptyDeck({ file_id: 'cap_deck', file_name: 'cap.pptx' }));
    for (let i = 0; i < MAX_AI_EDIT_HISTORY + 7; i++) {
      engine.runTrackedAiEdit('slide_set_notes_text', `Edit #${i}`, () => {
        engine.setNotesText(0, `Note ${i}`);
      });
    }

    const deck = engine.getDeck();
    expect(deck.ai_edits.length).toBe(MAX_AI_EDIT_HISTORY);
    expect(deck.ai_edits[0].summary).toBe('Edit #7');
    expect(deck.ai_edits[deck.ai_edits.length - 1].summary).toBe(`Edit #${MAX_AI_EDIT_HISTORY + 6}`);

    const pptxBuf = await exportDeckToPptxBuffer(deck);
    const zip = await JSZip.loadAsync(pptxBuf);
    const sidecarRaw = await zip.file('ppt/dshStudio/index.json')!.async('string');
    const sidecar = JSON.parse(sidecarRaw);
    expect(sidecar.ai_edits).toEqual([]);
  });
});

describe('File Trust Boundary enforcement', () => {
  let allowedDir = '';
  let outsideDir = '';
  let server: http.Server;
  let port = 0;
  let dispose: () => void;

  beforeAll(async () => {
    allowedDir = mkdtempSync(path.join(tmpdir(), 'ppt-trust-allowed-'));
    outsideDir = mkdtempSync(path.join(tmpdir(), 'ppt-trust-outside-'));
    const pptxBuf = await exportDeckToPptxBuffer(
      createEmptyDeck({ file_id: 'trust_deck', file_name: 'ok.pptx' }),
    );
    writeFileSync(path.join(outsideDir, 'outside.pptx'), pptxBuf);
    writeFileSync(path.join(allowedDir, 'not-a-ppt.txt'), 'hello', 'utf8');

    let handler: ((req: http.IncomingMessage, res: http.ServerResponse) => void) | null = null;
    const fakeWebServer = {
      protocol: 'http:' as const,
      register: (cfg: { handler: typeof handler }) => {
        handler = cfg.handler;
        return () => {};
      },
    };
    const fakeCtx = {
      tools: { register: () => () => {} },
      webServer: fakeWebServer,
      get: (k: string) => (k === 'webServer' ? fakeWebServer : undefined),
    } as any;
    const registry = new DeckRegistry({ loadSampleDeck: false });
    dispose = registerPptStudioRoutes(fakeCtx, registry, new Map(), {
      allowedDirectories: [allowedDir],
    });

    server = http.createServer((req, res) => handler!(req, res));
    await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve));
    port = (server.address() as { port: number }).port;
  });

  afterAll(async () => {
    dispose?.();
    await new Promise<void>((resolve) => server.close(() => resolve()));
    rmSync(allowedDir, { recursive: true, force: true });
    rmSync(outsideDir, { recursive: true, force: true });
  });

  async function postJson(subPath: string, body: Record<string, unknown>) {
    return new Promise<{ status: number; json: any }>((resolve, reject) => {
      const payload = Buffer.from(JSON.stringify(body), 'utf8');
      const req = http.request(
        {
          hostname: '127.0.0.1',
          port,
          path: `${PPT_STUDIO_API_PREFIX}${subPath}`,
          method: 'POST',
          headers: {
            'content-type': 'application/json',
            'content-length': payload.length,
          },
        },
        (res) => {
          const chunks: Buffer[] = [];
          res.on('data', (c) => chunks.push(c));
          res.on('end', () =>
            resolve({
              status: res.statusCode ?? 0,
              json: JSON.parse(Buffer.concat(chunks).toString('utf8')),
            }),
          );
        },
      );
      req.on('error', reject);
      req.end(payload);
    });
  }

  it('blocks non-UI open-file outside boundary, non-presentation extensions, and out-of-boundary save-file', async () => {
    const blockedOutside = await postJson('/decks/open-file', {
      filePath: path.join(outsideDir, 'outside.pptx'),
    });
    expect(blockedOutside.status).toBe(403);

    const blockedExt = await postJson('/decks/open-file', {
      filePath: path.join(allowedDir, 'not-a-ppt.txt'),
      userInitiated: true,
    });
    expect(blockedExt.status).toBe(403);

    const blockedExternalExt = await postJson('/decks/open-external', {
      filePath: path.join(allowedDir, 'not-a-ppt.txt'),
    });
    expect(blockedExternalExt.status).toBe(403);

    // Explicit UI open-file succeeds and authorizes that deck directory for the session
    const uiOpened = await postJson('/decks/open-file', {
      filePath: path.join(outsideDir, 'outside.pptx'),
      userInitiated: true,
    });
    expect(uiOpened.status).toBe(200);
    const fileId = uiOpened.json.deck.file_id as string;

    // Saving to an unauthorized third directory is still blocked with 403
    const otherDir = mkdtempSync(path.join(tmpdir(), 'ppt-trust-other-'));
    try {
      const blockedSave = await postJson(`/decks/${encodeURIComponent(fileId)}/save-file`, {
        filePath: path.join(otherDir, 'evil.pptx'),
      });
      expect(blockedSave.status).toBe(403);
    } finally {
      rmSync(otherDir, { recursive: true, force: true });
    }
  });
});
