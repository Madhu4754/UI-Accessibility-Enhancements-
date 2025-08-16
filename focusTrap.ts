export function trapFocus(container: HTMLElement, onEscape?: () => void) {
  const selectors = [
    'a[href]','area[href]','input:not([disabled])','select:not([disabled])','textarea:not([disabled])',
    'button:not([disabled])','iframe','object','embed','[contenteditable]','[tabindex]:not([tabindex="-1"])'
  ].join(',');

  const nodes = Array.from(container.querySelectorAll<HTMLElement>(selectors))
  const first = nodes[0]
  const last = nodes[nodes.length - 1]

  function onKeyDown(e: KeyboardEvent) {
    if (e.key === 'Escape') {
      onEscape && onEscape()
      return
    }
    if (e.key !== 'Tab') return

    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault()
      last?.focus()
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault()
      first?.focus()
    }
  }

  container.addEventListener('keydown', onKeyDown)
  first?.focus()

  return () => container.removeEventListener('keydown', onKeyDown)
}
