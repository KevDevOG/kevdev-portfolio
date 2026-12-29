import type { Trade } from "./tradeIcons";

type Pick = 1 | 2 | 3;
const ink = "#121a2e";
const peach = "#ffb28c";
const line = { stroke: ink, strokeWidth: 4, strokeLinecap: "round", strokeLinejoin: "round" } as const;

/** Dónde se señala en el coche, sobre el dibujo de 240 × 96. */
const spots: Record<Pick, [number, number]> = { 1: [62, 72], 2: [206, 46], 3: [128, 32] };

function Car() {
  return (
    <g {...line} fill="#ffffff">
      <path d="M10 72V54q0-9 11-11l37-6 27-25h62l35 27 32 7q14 3 14 15v11Z" />
      <path d="M72 38 92 21h24v17ZM126 21h17l22 17h-39Z" fill="#c7d3ee" />
      <circle cx="62" cy="74" r="16" fill={ink} />
      <circle cx="186" cy="74" r="16" fill={ink} />
      <circle cx="62" cy="74" r="5" />
      <circle cx="186" cy="74" r="5" />
    </g>
  );
}

function Candle({ x }: { x: number }) {
  return (
    <g {...line}>
      <rect x={x - 11} y="28" width="22" height="30" fill="#ffffff" />
      <path d={`M${x} 28v-6`} fill="none" />
      <path d={`M${x} 6q8 9 0 14q-8-5 0-14Z`} fill={peach} strokeWidth="3" />
    </g>
  );
}

const chairs: Record<Pick, [number, number][]> = {
  1: [[22, 32], [74, 32]],
  2: [[37, 9], [59, 9], [37, 55], [59, 55]],
  3: [[25, 9], [48, 9], [71, 9], [25, 55], [48, 55], [71, 55]],
};

/** El dibujo de lo elegido: el mismo en el móvil del cliente y en la nota que llega. */
export function Mark({ trade, pick, className }: { trade: Trade; pick: Pick; className?: string }) {
  const steps = [1, 2, 3] as const;
  return (
    <svg viewBox={trade === "taller" ? "0 0 240 96" : "0 0 96 64"} aria-hidden="true" className={className}>
      {trade === "bar" && (
        <g {...line}>
          {chairs[pick].map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="6" fill={ink} />)}
          <rect x={[33, 27, 14][pick - 1]} y={pick === 1 ? 17 : 19} width={[30, 42, 68][pick - 1]} height={pick === 1 ? 30 : 26} rx={pick === 1 ? 15 : 5} fill="#ffffff" />
        </g>
      )}
      {trade === "tienda" && (
        <>
          {pick === 1 && <Candle x={48} />}
          {pick === 2 && <><Candle x={32} /><Candle x={64} /></>}
          {pick === 3 && (
            <g {...line} fill="#ffffff">
              <path d="M26 30h44v28H26ZM22 20h52v10H22ZM48 20v38" />
              <path d="M48 20q-16-2-12-11t12 11q16-2 12-11t-12 11" fill={peach} />
            </g>
          )}
          <path d="M4 60h88" {...line} />
        </>
      )}
      {trade === "otro" && (
        <g {...line} fill="none">
          <path d="M4 56h88" />
          {pick === 2 ? (
            <><circle cx="48" cy="26" r="11" fill={peach} /><path d="M48 5v2M27 26h2M67 26h2M33 11l2 2M63 11l-2 2" /></>
          ) : (
            <><path d="M32 56a16 16 0 0 1 32 0Z" fill={pick === 1 ? peach : "#c7d3ee"} /><path d={pick === 1 ? "M48 30V14M41 21l7-7 7 7" : "M48 14v16M41 23l7 7 7-7"} /></>
          )}
        </g>
      )}
      {trade === "clases" &&
        steps.map((n) => (
          <rect key={n} x={6 + (n - 1) * 28} y={60 - n * 17} width="28" height={n * 17} fill={n === pick ? peach : "#ffffff"} {...line} />
        ))}
      {trade === "pelu" && (
        <g {...line}>
          {steps.map((x) => steps.map((y) => (
            <rect key={`${x}${y}`} x={-12 + x * 24} y={-16 + y * 19} width="24" height="19" strokeWidth="3"
              fill={x === pick && y === slotRow[pick] ? peach : "#ffffff"} />
          )))}
        </g>
      )}
      {trade === "taller" && (
        <>
          <Car />
          <circle cx={spots[pick][0]} cy={spots[pick][1]} r="19" fill={peach} {...line} />
          <path d={`M${spots[pick][0]} ${spots[pick][1] - 9}v9M${spots[pick][0]} ${spots[pick][1] + 9}v.1`} {...line} strokeWidth="5" />
        </>
      )}
    </svg>
  );
}

/** En la agenda, a qué altura cae la hora libre de cada día. */
const slotRow: Record<Pick, number> = { 1: 3, 2: 1, 3: 2 };

/** Qué pregunta se contesta con el dibujo y no con botones. */
export const drawnGroup: Record<Trade, "a" | "b"> = {
  pelu: "b", taller: "a", bar: "a", tienda: "a", clases: "a", otro: "b",
};

/** Cada oficio se elige a su manera: una mesa, un hueco en la agenda, una parte del coche… */
export default function TradeScene({
  trade, value, labels, name, onPick,
}: {
  trade: Trade; value: number; labels: [string, string, string]; name: string; onPick: (pick: Pick) => void;
}) {
  const picks = [1, 2, 3] as const;
  const radio = (n: Pick) => (
    <input type="radio" name={name} checked={value === n} onChange={() => onPick(n)} className="sr-only" />
  );

  if (trade === "taller") {
    return (
      <div>
        <div className="relative">
          <svg viewBox="0 0 240 96" aria-hidden="true" className="block w-full"><Car /></svg>
          {picks.map((n) => (
            <label key={n} className="punto" style={{ left: `${(spots[n][0] / 240) * 100}%`, top: `${(spots[n][1] / 96) * 100}%` }}>
              {radio(n)}
              <span><span className="sr-only">{labels[n - 1]}</span><span aria-hidden="true">{value === n ? "!" : "?"}</span></span>
            </label>
          ))}
        </div>
        <p aria-hidden="true" className="mt-2 text-lg font-bold leading-tight">{labels[value - 1]}</p>
      </div>
    );
  }

  if (trade === "pelu") {
    const slots = labels.map((label) => label.split(", "));
    const hours = [slots[1][1], slots[2][1], slots[0][1]];
    return (
      <div className="grid grid-cols-3 gap-1.5">
        {picks.map((n) => (
          <div key={n} className="grid gap-1 text-center">
            <p aria-hidden="true" className="text-sm font-bold">{slots[n - 1][0]}</p>
            {hours.map((hour, row) =>
              row + 1 === slotRow[n] ? (
                <label key={hour}>
                  {radio(n)}
                  <span className="pieza min-h-11 justify-center"><span className="sr-only">{slots[n - 1][0]}, </span>{hour}</span>
                </label>
              ) : (
                <p key={hour} aria-hidden="true" className="flex min-h-7 items-center justify-center bg-niebla text-sm text-tinta-suave line-through">{hour}</p>
              ),
            )}
          </div>
        ))}
      </div>
    );
  }

  if (trade === "clases") {
    return (
      <div className="flex flex-col-reverse">
        {picks.map((n) => (
          <label key={n} style={{ marginLeft: `${(n - 1) * 21}%` }} className={n < 3 ? "-mt-[3px]" : undefined}>
            {radio(n)}
            <span className="pieza min-h-11 px-3">{labels[n - 1]}</span>
          </label>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-3 gap-1.5">
      {picks.map((n) => (
        <label key={n}>
          {radio(n)}
          <span className="pieza h-full flex-col px-1 py-2 text-center text-sm">
            <Mark trade={trade} pick={n} className="w-full max-w-20" />
            {labels[n - 1]}
          </span>
        </label>
      ))}
    </div>
  );
}
