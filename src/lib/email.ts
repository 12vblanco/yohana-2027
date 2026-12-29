import type { FocusEvent, PointerEvent } from 'react';
import { site } from '../content';

/*
 * Anti-harvesting: the address is stored reversed + base64 (site.json meta.emailObfuscated), so it never appears
 * as plain text in the HTML or the JS bundle. Links carry a harmless href until a person hovers, focuses or taps
 * them; only then is the real mailto: written in.
 * To encode a new address: node -e "console.log(Buffer.from([...'name@example.com'].reverse().join('')).toString('base64'))"
 */
const decode = (s: string) => [...atob(s)].reverse().join('');

/** Props for an <a> that becomes a mailto: link on first interaction. */
export function mailtoProps(subject?: string, fallback = '#contact') {
  const reveal = (e: PointerEvent<HTMLAnchorElement> | FocusEvent<HTMLAnchorElement>) => {
    const a = e.currentTarget;
    if (a.dataset.mail) return;
    a.dataset.mail = '1';
    a.href = `mailto:${decode(site.meta.emailObfuscated)}${subject ? `?subject=${encodeURIComponent(subject)}` : ''}`;
  };
  return { href: fallback, onPointerEnter: reveal, onPointerDown: reveal, onFocus: reveal };
}
