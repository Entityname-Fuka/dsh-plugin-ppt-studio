/**
 * Lightweight, zero-dependency SVG markup sanitizer for embedded slide SVG shapes.
 * Strips executable elements, event handler attributes, and dangerous URL protocols
 * while preserving safe vector graphics primitives.
 */

const DANGEROUS_TAG_PAIRS = [
  'script',
  'foreignObject',
  'iframe',
  'object',
  'embed',
  'applet',
  'link',
  'meta',
  'base',
];

const DANGEROUS_SELF_CLOSING_TAGS = [
  'script',
  'foreignObject',
  'iframe',
  'object',
  'embed',
  'applet',
  'link',
  'meta',
  'base',
];

function decodeHtmlEntitiesForCheck(input: string): string {
  return input
    .replace(/&#x([0-9a-f]+);?/gi, (_, hex: string) => {
      const code = Number.parseInt(hex, 16);
      return Number.isFinite(code) ? String.fromCodePoint(code) : '';
    })
    .replace(/&#([0-9]+);?/g, (_, dec: string) => {
      const code = Number.parseInt(dec, 10);
      return Number.isFinite(code) ? String.fromCodePoint(code) : '';
    })
    .replace(/&colon;/gi, ':')
    .replace(/&tab;/gi, '\t')
    .replace(/&newline;/gi, '\n');
}

function isDangerousUrlValue(rawValue: string): boolean {
  const decoded = decodeHtmlEntitiesForCheck(rawValue)
    .replace(/[\u0000-\u0020]+/g, '')
    .toLowerCase();
  return (
    decoded.startsWith('javascript:') ||
    decoded.startsWith('vbscript:') ||
    decoded.startsWith('data:text/html') ||
    decoded.startsWith('data:application/xhtml')
  );
}

function sanitizeStyleText(cssText: string): string {
  return cssText
    .replace(/@import\b[^;]*(;|$)/gi, '')
    .replace(/expression\s*\([^)]*\)/gi, '')
    .replace(/url\s*\(\s*(['"]?)\s*(?:javascript|vbscript|data:text\/html)[\s\S]*?\1\s*\)/gi, 'none');
}

export function sanitizeSvgMarkup(markup: string | undefined): string {
  if (!markup || typeof markup !== 'string') return '';
  let out = markup;

  // 1. Remove paired dangerous tags and their contents
  for (const tag of DANGEROUS_TAG_PAIRS) {
    const pairRe = new RegExp(`<${tag}\\b[^>]*>[\\s\\S]*?<\\/${tag}\\s*>`, 'gi');
    out = out.replace(pairRe, '');
  }

  // 2. Remove self-closing or unclosed dangerous tags
  for (const tag of DANGEROUS_SELF_CLOSING_TAGS) {
    const openRe = new RegExp(`<\\/?${tag}\\b[^>]*\\/?>`, 'gi');
    out = out.replace(openRe, '');
  }

  // 3. Sanitize <style> blocks
  out = out.replace(
    /(<style\b[^>]*>)([\s\S]*?)(<\/style\s*>)/gi,
    (_m, open: string, body: string, close: string) =>
      `${open}${sanitizeStyleText(body)}${close}`,
  );

  // 4. Remove inline event handler attributes (on*)
  out = out.replace(
    /\s+on[a-z0-9_-]+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s"'=<>`]+)/gi,
    '',
  );

  // 5. Remove dangerous URL protocols in href / xlink:href / src / action / formaction
  out = out.replace(
    /\s+((?:xlink:)?href|src|action|formaction)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+))/gi,
    (match, _attr: string, dq?: string, sq?: string, uq?: string) => {
      const value = dq ?? sq ?? uq ?? '';
      return isDangerousUrlValue(value) ? '' : match;
    },
  );

  // 6. Sanitize inline style="..." attributes
  out = out.replace(
    /(\s+style\s*=\s*)(?:"([^"]*)"|'([^']*)')/gi,
    (_m, prefix: string, dq?: string, sq?: string) => {
      const quote = dq !== undefined ? '"' : "'";
      const cleaned = sanitizeStyleText(dq ?? sq ?? '');
      return `${prefix}${quote}${cleaned}${quote}`;
    },
  );

  return out;
}
