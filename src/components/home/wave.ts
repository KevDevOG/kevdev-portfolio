const SPEED = 1.5; // píxeles por milisegundo

/** Una onda sale de (x, y) y cada letra del titular salta cuando le llega. */
export function wave(title: HTMLElement | null, x: number, y: number, strength: number) {
  if (!title || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const letters = [...title.querySelectorAll<HTMLElement>("[data-letra]")];
  // Primero se mide todo y después se anima, para no recalcular la página en cada letra.
  const distances = letters.map((letter) => {
    const box = letter.getBoundingClientRect();
    return Math.hypot(box.left + box.width / 2 - x, box.top + box.height / 2 - y);
  });
  letters.forEach((letter, index) => {
    const reach = Math.max(0, 1 - distances[index] / 1600);
    const jump = strength * reach;
    if (jump < 0.01) return;
    letter.animate(
      [
        { transform: "none", easing: "cubic-bezier(0.2, 0.8, 0.4, 1)" },
        {
          transform: `translateY(${-0.34 * jump}em) rotate(${(index % 2 ? 7 : -7) * jump}deg) scaleY(${1 + 0.16 * jump})`,
          offset: 0.32,
          easing: "cubic-bezier(0.6, 0, 0.8, 0.4)",
        },
        { transform: `scaleY(${1 - 0.14 * jump}) scaleX(${1 + 0.06 * jump})`, offset: 0.64, easing: "ease-out" },
        { transform: `translateY(${-0.05 * jump}em)`, offset: 0.82, easing: "ease-in" },
        { transform: "none" },
      ],
      { duration: 620, delay: distances[index] / SPEED },
    );
  });
}
