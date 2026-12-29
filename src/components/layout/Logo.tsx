/** El KD: la K y la D en una sola pieza. Toma el color del texto que lo rodea. */
export default function Logo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 192 140" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M0 0h28v140H0zM25.35 70 79.1 0H122a70 70 0 0 1 0 140H79.1zM60.65 70 92.9 112H122a42 42 0 0 0 0-84H92.9z" />
    </svg>
  );
}
