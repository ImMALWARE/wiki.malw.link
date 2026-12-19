export function osKbd(md) {
  const format = (text, os) => {
    const raw = md.utils.escapeHtml(text)
    const out = os === 'mac'
      ? raw.replace(/\b(cmd|shift|opt(?:ions?)?)\b/gi, m => `<span class="kbd-mac">${{ cmd: '⌘', shift: '⇧' }[m.toLowerCase()] || '⌥'}</span>`)
      : !os || os === 'windows'
        ? raw.replace(/\bwin(?:dows)?\b/gi, '<svg class="kbd-win" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M0 0h7.5v7.5H0zm8.5 0H16v7.5H8.5zM0 8.5h7.5V16H0zm8.5 0H16V16H8.5z"/></svg>')
        : raw
    return os && out === raw ? out.replace(/^./, c => c.toUpperCase()) : out
  }

  md.core.ruler.push('os_kbd', state => {
    for (const token of state.tokens) {
      if (!token.children) continue
      const out = []
      for (let i = 0; i < token.children.length; i++) {
        const open = token.children[i].type === 'html_inline' && token.children[i].content.match(/^<kbd(\s[^>]*)?>$/i)
        const close = open ? token.children.findIndex((t, j) => j > i && t.type === 'html_inline' && /^<\/kbd>$/i.test(t.content)) : -1
        if (close === -1) {
          out.push(token.children[i])
          continue
        }
        const attrs = open[1] ? [...open[1].matchAll(/\b(mac|windows|linux|android|ios)\s*=\s*(?:"([^"]*)"|'([^']*)')/gi)].map(a => [a[1].toLowerCase(), a[2] ?? a[3]]) : []
        const def = format(token.children.slice(i + 1, close).map(t => t.content).join(''))
        token.children[i].content = attrs.length
          ? `<kbd class="${attrs.map(([os]) => `has-${os}`).join(' ')}">${attrs.map(([os, v]) => `<span data-os="${os}">${format(v, os)}</span>`).join('')}<span data-os="default">${def}</span></kbd>`
          : `<kbd>${def}</kbd>`
        out.push(token.children[i])
        i = close
      }
      token.children = out
    }
  })
}
