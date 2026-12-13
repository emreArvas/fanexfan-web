import type { SVGProps } from 'react';

type P = SVGProps<SVGSVGElement>;
const base = { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;

export const ArrowRight = (p: P) => (<svg {...base} strokeWidth={2} {...p}><path d="M5 12h14M13 6l6 6-6 6" /></svg>);
export const Menu = (p: P) => (<svg {...base} strokeWidth={2} {...p}><path d="M4 7h16M4 12h16M4 17h10" /></svg>);
export const Close = (p: P) => (<svg {...base} strokeWidth={2} {...p}><path d="M6 6l12 12M18 6 6 18" /></svg>);
export const Search = (p: P) => (<svg {...base} strokeWidth={2} {...p}><circle cx="11" cy="11" r="7" /><path d="M20 20l-4-4" /></svg>);
export const Play = (p: P) => (<svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M8 5v14l11-7z" /></svg>);
export const Bulb = (p: P) => (<svg {...base} {...p}><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.8.8 1 1.5 1 2.5h6c0-1 .2-1.7 1-2.5A6 6 0 0 0 12 3z" /></svg>);
export const Factory = (p: P) => (<svg {...base} {...p}><path d="M3 21V10l6 4V10l6 4V6l6 4v11z" /><path d="M7 17h2M12 17h2M17 17h2" /></svg>);
export const Flask = (p: P) => (<svg {...base} {...p}><path d="M9 3h6M10 3v6L4 19a2 2 0 0 0 2 3h12a2 2 0 0 0 2-3l-6-10V3" /><path d="M7 15h10" /></svg>);
export const Globe = (p: P) => (<svg {...base} {...p}><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" /></svg>);
export const Wrench = (p: P) => (<svg {...base} {...p}><path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.4-.6-.6-2.4z" /></svg>);
export const Pin = (p: P) => (<svg {...base} {...p}><path d="M12 22s7-7 7-12a7 7 0 0 0-14 0c0 5 7 12 7 12z" /><circle cx="12" cy="10" r="2.5" /></svg>);
export const Phone = (p: P) => (<svg {...base} {...p}><path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A17 17 0 0 1 3 5a2 2 0 0 1 2-2z" /></svg>);
export const WhatsApp = (p: P) => (<svg viewBox="0 0 24 24" width={24} height={24} {...p}><path fill="currentColor" stroke="none" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.4.8 3.2.6a2.8 2.8 0 0 0 1.8-1.3 2.3 2.3 0 0 0 .2-1.3c-.1-.1-.3-.2-.5-.3z"/></svg>);
export const Mail = (p: P) => (<svg {...base} {...p}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 6 9-6" /></svg>);
export const Clock = (p: P) => (<svg {...base} {...p}><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>);
export const Check = (p: P) => (<svg {...base} strokeWidth={2.2} {...p}><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>);

export const valueIcons = {
  spark: (p: P) => (<svg {...base} {...p}><path d="M12 2v6M12 16v6M2 12h6M16 12h6M5 5l3 3M16 16l3 3M5 19l3-3M16 8l3-3" /></svg>),
  shield: (p: P) => (<svg {...base} {...p}><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" /><path d="M8.5 12l2.5 2.5 4.5-5" /></svg>),
  bolt: (p: P) => (<svg {...base} {...p}><path d="M13 2L4 14h7l-1 8 9-12h-7z" /></svg>),
  gear: (p: P) => (<svg {...base} {...p}><circle cx="12" cy="12" r="3" /><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9 7 7M17 17l2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1" /></svg>),
};

/** Fotoğrafı olmayan kategoriler için çizim ikonları */
const lineProps = { viewBox: '0 0 120 120', fill: 'none', stroke: 'currentColor', strokeWidth: 2.2, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;
export const productLineIcons: Record<string, (p: P) => React.ReactElement> = {
  dekoratif: (p) => (
    <svg {...lineProps} {...p}>
      <path d="M60 14v18" /><circle cx="60" cy="36" r="6" /><path d="M60 42v12" /><ellipse cx="60" cy="58" rx="12" ry="6" />
      <path d="M48 58c-20 2-34 0-42-4M72 58c20 2 34 0 42-4M58 62c-6 14-14 24-24 30M62 62c6 14 14 24 24 30" />
      <path d="M54 64h12v10a6 6 0 0 1-12 0z" />
    </svg>
  ),
  yedek: (p) => (
    <svg {...lineProps} {...p}>
      <circle cx="44" cy="50" r="20" /><circle cx="44" cy="50" r="8" />
      {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (<path key={a} d="M44 26v-6" transform={`rotate(${a} 44 50)`} />))}
      <circle cx="82" cy="78" r="14" /><circle cx="82" cy="78" r="5" /><path d="M20 100l20-20M30 94l-10 10" />
    </svg>
  ),
};
