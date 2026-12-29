/** Un dibujo por negocio, del mismo trazo que el timbre. */
const drawings = {
  pelu: <><circle cx="17" cy="48" r="8" /><circle cx="47" cy="48" r="8" /><path d="M22 42 44 8M42 42 20 8" /></>,
  taller: <path d="M50 10 40 20l4 4 10-10a13 13 0 0 1-17 17L19 53a6 6 0 0 1-8-8l22-18A13 13 0 0 1 50 10Z" />,
  bar: <><path d="M10 26h34v16a12 12 0 0 1-12 12H22a12 12 0 0 1-12-12Z" /><path d="M44 30h5a7 7 0 0 1 0 14h-5M20 18v-8M33 18v-8" /></>,
  tienda: <><path d="M10 22h44l-4 34H14Z" /><path d="M22 28v-8a10 10 0 0 1 20 0v8" /></>,
  clases: <><path d="M12 52l4-14L42 12l10 10-26 26Z" /><path d="M36 18l10 10" /></>,
  otro: <><path d="M8 12h48v32H30L18 56V44H8Z" /><path d="M20 28h24" /></>,
} as const;

export type Trade = keyof typeof drawings;
export const trades = Object.keys(drawings) as Trade[];

export function TradeIcon({ trade, className }: { trade: Trade; className?: string }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      {drawings[trade]}
    </svg>
  );
}
