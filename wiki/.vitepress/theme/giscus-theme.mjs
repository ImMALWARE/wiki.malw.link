export const DEFAULT_LIGHT_TOKENS = {
  '--primary': '#3757c8',
  '--on-primary': '#ffffff',
  '--secondary-container': '#dee1f9',
  '--on-secondary-container': '#161b2c',
  '--surface-container-lowest': '#ffffff',
  '--surface-container-low': '#f4f2fa',
  '--surface-container': '#eeedf4',
  '--surface-container-high': '#e8e7ef',
  '--surface-container-highest': '#e2e1e9',
  '--on-surface': '#1a1b21',
  '--on-surface-variant': '#46464f',
  '--outline': '#767680',
  '--outline-variant': '#c6c5d0',
  '--error': '#ba1a1a',
  '--error-container': '#ffdad6'
}

export const DEFAULT_DARK_TOKENS = {
  '--primary': '#b8c4ff',
  '--on-primary': '#002388',
  '--secondary-container': '#424659',
  '--on-secondary-container': '#dee1f9',
  '--surface-container-lowest': '#0d0e13',
  '--surface-container-low': '#1a1b21',
  '--surface-container': '#1e1f25',
  '--surface-container-high': '#282930',
  '--surface-container-highest': '#33343b',
  '--on-surface': '#e2e1e9',
  '--on-surface-variant': '#c6c5d0',
  '--outline': '#90909a',
  '--outline-variant': '#46464f',
  '--error': '#ffb4ab',
  '--error-container': '#93000a'
}

const SYNTAX = {
  comment: ['#6e7781', '#8b949e'],
  constant: ['#0550ae', '#79c0ff'],
  entity: ['#8250df', '#d2a8ff'],
  'storage-modifier-import': ['#24292f', '#c9d1d9'],
  'entity-tag': ['#116329', '#7ee787'],
  keyword: ['#cf222e', '#ff7b72'],
  string: ['#0a3069', '#a5d6ff'],
  variable: ['#953800', '#ffa657'],
  'brackethighlighter-unmatched': ['#82071e', '#f85149'],
  'string-regexp': ['#116329', '#7ee787'],
  'markup-list': ['#3b2300', '#f2cc60'],
  'markup-heading': ['#0550ae', '#1f6feb'],
  'markup-italic': ['#24292f', '#c9d1d9'],
  'markup-bold': ['#24292f', '#c9d1d9'],
  'markup-deleted-text': ['#82071e', '#ffdcd7'],
  'markup-deleted-bg': ['#ffebe9', '#67060c'],
  'markup-inserted-text': ['#116329', '#aff5b4'],
  'markup-inserted-bg': ['#dafbe1', '#033a16'],
  'meta-diff-range': ['#8250df', '#d2a8ff'],
  'constant-other-reference-link': ['#0a3069', '#a5d6ff']
}

export function readBodyM3Tokens(isDark) {
  const fallback = isDark ? DEFAULT_DARK_TOKENS : DEFAULT_LIGHT_TOKENS
  if (typeof document === 'undefined') return fallback
  const cs = getComputedStyle(document.body)
  return Object.fromEntries(
    Object.keys(fallback).map(k => [k, cs.getPropertyValue(k).trim() || fallback[k]])
  )
}

function minifyCss(css) {
  return css
    .replace(/\s*\n\s*/g, '')
    .replace(/\s*([{};,>])\s*/g, '$1')
    .replace(/:\s+/g, ':')
    .replace(/;}/g, '}')
}

export function buildGiscusM3Css(t, isDark) {
  const vars = Object.entries(t).map(([k, v]) => `${k}:${v};`).join('')
  const syntax = Object.entries(SYNTAX)
    .map(([k, v]) => `--color-prettylights-syntax-${k}:${v[isDark ? 1 : 0]};`)
    .join('')

  return minifyCss(`
@import url("https://fonts.googleapis.com/css2?family=Google+Sans:wght@400;500;700&family=Roboto+Mono:wght@400;500&display=swap");

:host, html, body, main {
  --font-family-sans: "Google Sans", "Product Sans", system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  --font-family-monospace: "Roboto Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  --font-family-default: var(--font-family-sans);
  font-family: var(--font-family-sans);
}

main {
  padding: 2px;
  ${vars}
  ${syntax}
  --color-canvas-default: transparent;
  --color-canvas-overlay: var(--surface-container-high);
  --color-canvas-inset: var(--surface-container-low);
  --color-canvas-subtle: var(--surface-container);
  --color-fg-default: var(--on-surface);
  --color-fg-muted: var(--on-surface-variant);
  --color-fg-subtle: var(--outline);
  --color-border-default: color-mix(in srgb, var(--outline-variant) 55%, transparent);
  --color-border-muted: color-mix(in srgb, var(--outline-variant) 35%, transparent);
  --color-neutral-muted: var(--surface-container-high);
  --color-accent-fg: var(--primary);
  --color-accent-emphasis: var(--primary);
  --color-accent-muted: color-mix(in srgb, var(--primary) 42%, transparent);
  --color-accent-subtle: var(--secondary-container);
  --color-success-fg: ${isDark ? '#7ee787' : '#1a7f37'};
  --color-attention-fg: ${isDark ? '#d29922' : '#9a6700'};
  --color-attention-muted: ${isDark ? 'rgb(187 128 9 / 40%)' : 'rgb(212 167 44 / 40%)'};
  --color-attention-subtle: ${isDark ? 'rgb(187 128 9 / 15%)' : '#fff8c5'};
  --color-danger-fg: var(--error);
  --color-danger-muted: color-mix(in srgb, var(--error) 40%, transparent);
  --color-danger-subtle: var(--error-container);
  --color-btn-text: var(--on-surface);
  --color-btn-bg: var(--surface-container-high);
  --color-btn-border: var(--color-border-default);
  --color-btn-hover-bg: var(--surface-container-highest);
  --color-btn-hover-border: var(--outline);
  --color-btn-active-bg: var(--secondary-container);
  --color-btn-active-border: var(--outline);
  --color-btn-selected-bg: var(--secondary-container);
  --color-btn-primary-text: var(--on-primary);
  --color-btn-primary-bg: var(--primary);
  --color-btn-primary-border: transparent;
  --color-btn-primary-hover-bg: color-mix(in srgb, var(--primary) 88%, var(--on-primary));
  --color-btn-primary-hover-border: transparent;
  --color-btn-primary-selected-bg: color-mix(in srgb, var(--primary) 80%, var(--on-primary));
  --color-btn-primary-disabled-text: color-mix(in srgb, var(--on-surface) 38%, transparent);
  --color-btn-primary-disabled-bg: color-mix(in srgb, var(--on-surface) 12%, transparent);
  --color-btn-primary-disabled-border: transparent;
  --color-action-list-item-default-hover-bg: color-mix(in srgb, var(--on-surface) 8%, transparent);
  --color-social-reaction-bg-hover: var(--surface-container-high);
  --color-social-reaction-bg-reacted-hover: color-mix(in srgb, var(--secondary-container) 85%, var(--primary));
}

main .pagination-loader-container {
  background-image: url("https://github.com/images/modules/pulls/progressive-disclosure-line${isDark ? '-dark' : ''}.svg");
}

main .gsc-loading-image {
  background-image: url("https://github.githubassets.com/images/mona-loading-${isDark ? 'dark' : 'default'}.gif");
}

.gsc-main { gap: 1.25rem !important; }
.gsc-comments { gap: 1rem !important; }

.gsc-comments-count a,
.gsc-reactions-count a {
  text-decoration: none !important;
  font-weight: 600;
}

.gsc-comments-count a:hover,
.gsc-reactions-count a:hover {
  text-decoration: underline !important;
}

.btn,
.btn-primary,
.BtnGroup,
.BtnGroup-item,
.gsc-comment-box-tabs > div:first-child > button,
.gsc-comment-author span.rounded-xl,
.gsc-reply-author span.rounded-xl,
.gsc-reply-box > button,
.gsc-social-reaction-summary-item,
.gsc-pagination-button {
  border-radius: 9999px !important;
}

.btn,
.btn-primary {
  font-weight: 500 !important;
  padding: 0.45rem 1.15rem !important;
  box-shadow: none !important;
  transition: background-color 0.15s ease, color 0.15s ease, border-color 0.15s ease !important;
}

.BtnGroup {
  padding: 3px !important;
  gap: 2px;
  border: 1px solid var(--color-border-default);
  background-color: var(--surface-container) !important;
}

.BtnGroup-item {
  padding: 0 !important;
  border: none !important;
}

.BtnGroup-item .btn {
  padding: 0.28rem 0.85rem !important;
  font-size: 0.8125rem !important;
  background: transparent !important;
  border: none !important;
}

.BtnGroup-item--selected {
  background-color: var(--secondary-container) !important;
}

.BtnGroup-item--selected .btn {
  color: var(--on-secondary-container) !important;
  font-weight: 600 !important;
}

.gsc-comment-box:not(.gsc-comment-box-is-reply),
.gsc-comment > div {
  border-radius: 1.25rem !important;
  background-color: var(--surface-container-low) !important;
  border: 1px solid var(--color-border-default) !important;
  overflow: hidden;
}

.gsc-comment-box:not(.gsc-comment-box-is-reply) {
  padding: 0.35rem;
}

.gsc-comment-box-tabs {
  background: transparent !important;
  border: none !important;
  padding: 0.4rem 0.5rem 0.2rem !important;
}

.gsc-comment-box-tabs > div:first-child {
  margin: 0 !important;
  display: inline-flex;
  gap: 0.25rem;
  padding: 0.2rem;
  border-radius: 9999px;
  background-color: var(--surface-container);
}

.gsc-comment-box-tabs > div:first-child > button {
  margin: 0 !important;
  border: none !important;
  padding: 0.32rem 0.95rem !important;
  font-size: 0.84rem !important;
  font-weight: 500 !important;
  background: transparent !important;
  color: var(--on-surface-variant) !important;
  transition: background-color 0.15s ease, color 0.15s ease;
}

.gsc-comment-box-tabs > div:first-child > button.color-bg-canvas {
  background-color: var(--secondary-container) !important;
  color: var(--on-secondary-container) !important;
  font-weight: 600 !important;
}

.gsc-comment-box-write,
.gsc-comment-box-preview {
  border-radius: 1rem !important;
  background-color: var(--surface-container-lowest) !important;
  border: 1px solid var(--color-border-default) !important;
}

.gsc-comment-box-write {
  overflow: hidden;
  transition: border-color 0.15s ease, box-shadow 0.15s ease;
}

.gsc-comment-box-write:focus-within {
  border-color: var(--primary) !important;
  box-shadow: 0 0 0 2px color-mix(in srgb, var(--primary) 22%, transparent) !important;
}

.gsc-comment-box-textarea {
  border: none !important;
  border-radius: 0 !important;
  background: transparent !important;
  padding: 0.75rem 0.95rem !important;
  font-size: 0.92rem !important;
  line-height: 1.55 !important;
  box-shadow: none !important;
}

.gsc-comment-box-textarea-extras {
  border: none !important;
  border-top: 1px solid var(--color-border-muted) !important;
  border-radius: 0 !important;
  background: transparent !important;
  padding: 0.35rem 0.8rem !important;
}

.gsc-comment-box-preview {
  padding: 0.75rem 0.95rem !important;
}

.gsc-comment-box-bottom {
  margin: 0.4rem 0.5rem 0.45rem !important;
}

.gsc-comment > div.color-box-border-info {
  border-color: color-mix(in srgb, var(--primary) 50%, transparent) !important;
}

.gsc-comment-header {
  padding: 0.85rem 1rem 0.25rem !important;
}

.gsc-comment-content {
  padding: 0.55rem 1rem 0.85rem !important;
  font-size: 0.93rem;
  line-height: 1.6;
}

.gsc-comment-author span.rounded-xl,
.gsc-reply-author span.rounded-xl {
  background-color: var(--secondary-container) !important;
  color: var(--on-secondary-container) !important;
  border-color: transparent !important;
  padding: 0.1rem 0.55rem !important;
  font-weight: 600 !important;
}

.gsc-replies,
.gsc-reply-box {
  background-color: var(--surface-container) !important;
  border-top: 1px solid var(--color-border-muted) !important;
}

.gsc-tl-line {
  background-color: var(--color-border-default) !important;
}

.gsc-reply-box {
  padding: 0.65rem 1rem !important;
  border-bottom-left-radius: 1.25rem !important;
  border-bottom-right-radius: 1.25rem !important;
}

.gsc-reply-box > button {
  padding: 0.45rem 1rem !important;
  background-color: var(--surface-container-lowest) !important;
  border: 1px solid var(--color-border-default) !important;
  font-size: 0.88rem !important;
  transition: border-color 0.15s ease;
}

.gsc-reply-box > button:hover {
  border-color: var(--primary) !important;
}

.gsc-social-reaction-summary-item {
  display: inline-flex !important;
  align-items: center !important;
  justify-content: center !important;
  gap: 0.35rem;
  height: 2rem !important;
  line-height: 1 !important;
  padding: 0 0.7rem !important;
  background-color: var(--surface-container-low);
  border: 1px solid var(--color-border-default);
  font-weight: 500;
  transition: background-color 0.15s ease, border-color 0.15s ease;
}

.gsc-social-reaction-summary-item > span {
  display: inline-flex !important;
  align-items: center !important;
  margin: 0 !important;
  padding: 0 !important;
  line-height: 1 !important;
}

.gsc-reactions-button {
  width: 2rem !important;
  height: 2rem !important;
  padding: 0 !important;
  background-color: var(--surface-container) !important;
}

.gsc-social-reaction-summary-item.has-reacted {
  background-color: var(--secondary-container) !important;
  color: var(--on-secondary-container) !important;
  border-color: var(--primary) !important;
}

.gsc-reactions-popover {
  border-radius: 1rem !important;
  background-color: var(--surface-container-high) !important;
  border: 1px solid var(--color-border-default) !important;
  box-shadow: 0 10px 28px rgb(0 0 0 / 24%) !important;
  width: 10.5rem !important;
  padding: 0.2rem;
}

.gsc-emoji-button {
  border-radius: 0.5rem !important;
}

.gsc-pagination-button {
  background-color: var(--surface-container) !important;
  padding: 0.45rem 1.25rem !important;
}

.markdown pre,
.markdown .highlight pre {
  border-radius: 12px !important;
  background-color: var(--surface-container) !important;
  border: 1px solid var(--color-border-muted);
}

.markdown code:not(pre > code),
.markdown tt {
  border-radius: 6px !important;
  background-color: var(--surface-container-highest) !important;
  padding: 0.15em 0.4em !important;
}

.markdown blockquote {
  border-left: 4px solid var(--primary) !important;
  background-color: var(--surface-container);
  padding: 0.5rem 0.9rem !important;
  border-radius: 0 10px 10px 0;
}
`)
}

export function buildGiscusDataUrl(isDark) {
  return 'data:text/css;charset=utf-8,' + encodeURIComponent(buildGiscusM3Css(readBodyM3Tokens(isDark), isDark))
}
