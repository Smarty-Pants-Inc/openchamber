import type { Tokens } from 'marked';
import { escapeRawMarkdownHtml } from './markdownSecurity';

/**
 * Display-only claim marks. A backend may attach `metadata.claimMarks` to a finished assistant text part: a sorted list
 * of `{ start, end }` UTF-16 offsets into the part's text, where `end` is the point at which a short "not checked"
 * label belongs. The label is drawn there in a quiet secondary style. The part's text, copies and exports are unchanged.
 */
const OPEN = '\uE000';
const CLOSE = '\uE001';
const MAX_MARKS = 1000;
const MARK_RE = /^\uE000([^\uE000\uE001]{1,64})\uE001/;

type Span = { start: number; end: number };

const isSpan = (value: unknown, length: number): value is Span => {
  if (!value || typeof value !== 'object') return false;
  const { start, end } = value as Record<string, unknown>;
  return Number.isSafeInteger(start) && Number.isSafeInteger(end)
    && (start as number) >= 0 && (start as number) <= (end as number) && (end as number) <= length;
};

/** The valid marks of `metadata` for `text`, or none: a malformed, unsorted or out-of-range list is ignored whole. */
export const readClaimMarks = (metadata: unknown, text: string): Span[] => {
  const marks = metadata && typeof metadata === 'object' ? (metadata as { claimMarks?: unknown }).claimMarks : undefined;
  if (!Array.isArray(marks) || marks.length === 0 || marks.length > MAX_MARKS) return [];
  if (!marks.every((mark) => isSpan(mark, text.length))) return [];
  for (let i = 1; i < marks.length; i += 1) if ((marks[i] as Span).end < (marks[i - 1] as Span).end) return [];
  return marks as Span[];
};

/** The markdown source with ` <label>` at each mark's end, the label delimited for the inline renderer below. */
export const withClaimMarks = (text: string, marks: readonly Span[], label: string): string => {
  if (marks.length === 0 || !label) return text;
  const safeLabel = label.replace(/[\uE000\uE001]/g, '').slice(0, 64);
  let result = '';
  let from = 0;
  for (const { end } of marks) {
    result += `${text.slice(from, end)} ${OPEN}${safeLabel}${CLOSE}`;
    from = end;
  }
  return result + text.slice(from);
};

type ClaimMarkToken = { type: 'claimMark'; raw: string; text: string };

/** Inline renderer for a delimited label: plain text in a span, never markdown or HTML. */
export const claimMarkExtension = {
  name: 'claimMark',
  level: 'inline' as const,
  start(src: string) {
    const index = src.indexOf(OPEN);
    return index < 0 ? undefined : index;
  },
  tokenizer(src: string): ClaimMarkToken | undefined {
    const match = MARK_RE.exec(src);
    if (!match) return undefined;
    return { type: 'claimMark', raw: match[0], text: match[1] ?? '' };
  },
  renderer(token: Tokens.Generic) {
    return `<span class="whitespace-nowrap text-muted-foreground" data-claim-mark="true">${escapeRawMarkdownHtml((token as ClaimMarkToken).text)}</span>`;
  },
};
