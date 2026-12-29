import Image from "next/image";

const panels = [0, 1, 2] as const;

/** Una captura doblada en tres que se abre al hacer scroll. Sin soporte, se ve abierta. */
export default function FoldedShot({
  src,
  alt,
  width,
  height,
  sizes,
  className = "",
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  sizes: string;
  className?: string;
}) {
  // Cada tercio cuelga del anterior: al girar uno, arrastra a los que tiene debajo.
  const fold = (panel: (typeof panels)[number]): React.ReactNode => (
    <span className="pliego" data-pliego={panel}>
      <span className="pliego-cara">
        <Image
          src={src}
          alt={panel === 0 ? alt : ""}
          width={width}
          height={height}
          sizes={sizes}
          className="w-full max-w-none"
          style={{ transform: `translateY(${(-100 / 3) * panel}%)` }}
        />
      </span>
      {panel < 2 && fold(panels[panel + 1])}
    </span>
  );

  return (
    <div className={`plegado ${className}`} style={{ aspectRatio: `${width} / ${height}` }}>
      {fold(0)}
    </div>
  );
}
