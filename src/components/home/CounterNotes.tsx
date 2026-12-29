"use client";

import { useEffect, useRef, useState } from "react";
import type { Body, Constraint, Engine, IEventCollision } from "matter-js";
import { wave } from "./wave";

export interface Note {
  ask: string;
  solution: string;
}

interface Item {
  el: HTMLElement;
  body: Body;
  w: number;
  h: number;
}

interface Stage {
  scatter: () => void;
  tidy: () => void;
  destroy: () => void;
}

const paper = ["bg-white", "bg-crema", "bg-cielo", "bg-cielo", "bg-white", "bg-crema"];
const GAP = 10;
const STEP = 1000 / 60;

/** Los pedidos caen y se amontonan (`scatter`) o se colocan en cuadrícula (`tidy`). */
function createStage(
  M: typeof import("matter-js"),
  area: HTMLElement,
  onLand: (x: number, y: number, force: number) => void,
): Stage {
  const { Bodies, Body, Composite, Constraint, Engine, Events, Sleeping } = M;
  const elements = [...area.querySelectorAll<HTMLElement>("[data-nota]")];
  const engine: Engine = Engine.create({ enableSleeping: true, gravity: { x: 0, y: 1.5 } });
  let items: Item[] = [];
  let frame = 0;
  let last = 0;
  let pending = 0;
  let visible = true;
  let loose = false;
  let width = 0;
  let grip: Constraint | null = null;

  // Cada nota que cae con fuerza hace vibrar el titular.
  Events.on(engine, "collisionStart", ({ pairs }: IEventCollision<Engine>) => {
    if (!loose || !visible) return;
    const hit = pairs
      .map(({ bodyA, bodyB }) => ({ body: bodyA.isStatic ? bodyB : bodyA, speed: Math.abs(bodyA.velocity.y - bodyB.velocity.y) }))
      .sort((a, b) => b.speed - a.speed)[0];
    if (!hit || hit.speed < 7) return;
    const box = area.getBoundingClientRect();
    onLand(box.left + hit.body.position.x, box.top + hit.body.position.y, Math.min(hit.speed / 45, 0.5));
  });

  const paint = ({ el, body, w, h }: Item) => {
    el.style.transform = `translate(${body.position.x - w / 2}px, ${body.position.y - h / 2}px) rotate(${body.angle}rad)`;
  };

  const tick = (now: number) => {
    // Paso fijo: misma velocidad a 60 y 120 Hz, y nunca un intervalo de cero.
    pending = Math.min(pending + Math.max(now - last, 0), STEP * 3);
    last = now;
    while (pending >= STEP) {
      Engine.update(engine, STEP);
      pending -= STEP;
    }
    items.forEach(paint);
    // Sin nada moviéndose no se gasta batería.
    if (loose && visible && (grip || items.some(({ body }) => !body.isSleeping))) {
      frame = requestAnimationFrame(tick);
    } else {
      frame = 0;
    }
  };

  const run = () => {
    if (frame || !loose || !visible) return;
    last = performance.now();
    frame = requestAnimationFrame(tick);
  };

  const build = (fromTop: boolean) => {
    const previous = items;
    Composite.clear(engine.world, false);
    width = area.clientWidth;
    const height = area.clientHeight;
    // En pantallas estrechas caen en dos columnas y casi planas: el montón no llega al titular.
    const narrow = width < 600;
    const tilt = narrow ? 0.22 : 1;
    const wall = { isStatic: true, friction: 0.3 };
    Composite.add(engine.world, [
      Bodies.rectangle(width / 2, height + 100, width * 3, 200, wall),
      Bodies.rectangle(-100, 0, 200, 6000, wall),
      Bodies.rectangle(width + 100, 0, 200, 6000, wall),
    ]);
    items = elements.map((el, index) => {
      const w = el.offsetWidth;
      const h = el.offsetHeight;
      const room = Math.max(width - w, 0);
      const sway = Math.max(width / 2 - w, 0) * ((index * 0.37 + 0.12) % 1);
      const lane = w / 2 + (narrow ? (index % 2 ? room - sway : sway) : ((index * 0.37 + 0.12) % 1) * room);
      const start = previous[index]?.body.position;
      const x = fromTop || !start ? lane : Math.min(Math.max(start.x, w / 2), width - w / 2);
      const y = fromTop || !start ? -90 - index * 170 : start.y;
      const body = Bodies.rectangle(x, y, w, h, {
        restitution: 0.32,
        friction: 0.12,
        frictionStatic: 0.2,
        frictionAir: 0.012,
        density: 0.0012,
        angle: fromTop ? (index % 2 ? 0.42 : -0.5) * tilt : start ? previous[index].body.angle : 0,
      });
      Composite.add(engine.world, body);
      return { el, body, w, h };
    });
  };

  const release = () => {
    if (grip) Composite.remove(engine.world, grip);
    grip = null;
  };

  const point = (event: PointerEvent) => {
    const box = area.getBoundingClientRect();
    return { x: event.clientX - box.left, y: event.clientY - box.top };
  };

  const down = (event: PointerEvent) => {
    const item = items.find(({ el }) => el.contains(event.target as Node));
    if (!item || !loose) return;
    if (event.pointerType !== "mouse") return;
    event.preventDefault();
    const at = point(event);
    const { body } = item;
    Sleeping.set(body, false);
    const dx = at.x - body.position.x;
    const dy = at.y - body.position.y;
    const cos = Math.cos(-body.angle);
    const sin = Math.sin(-body.angle);
    grip = Constraint.create({
      pointA: at,
      bodyB: body,
      pointB: { x: dx * cos - dy * sin, y: dx * sin + dy * cos },
      length: 0,
      stiffness: 0.18,
      damping: 0.1,
    });
    // Matter guarda el ángulo inicial: pointB debe estar en coordenadas del mundo.
    grip.pointB = { x: dx, y: dy };
    Composite.add(engine.world, grip);
    run();
  };

  const move = (event: PointerEvent) => {
    if (grip) grip.pointA = point(event);
  };

  // En pantallas táctiles la nota salta al tocarla y la página se sigue desplazando.
  const tap = (event: MouseEvent) => {
    const item = items.find(({ el }) => el.contains(event.target as Node));
    if (!item || !loose || (event as PointerEvent).pointerType === "mouse") return;
    items.forEach(({ body }) => Sleeping.set(body, false));
    Body.setVelocity(item.body, { x: (Math.random() - 0.5) * 8, y: -13 });
    Body.setAngularVelocity(item.body, (Math.random() - 0.5) * 0.3);
    run();
  };

  const scatter = () => {
    const first = items.length === 0;
    loose = true;
    elements.forEach((el) => (el.style.transition = "none"));
    build(first);
    if (!first) {
      const calm = width < 600 ? 0.2 : 1;
      items.forEach(({ body }, index) => {
        Body.setVelocity(body, { x: ((index % 3) - 1) * 6 * calm, y: -12 - (index % 2) * 5 });
        Body.setAngularVelocity(body, (index % 2 ? 0.07 : -0.06) * calm);
      });
    }
    run();
  };

  const tidy = () => {
    release();
    loose = false;
    cancelAnimationFrame(frame);
    frame = 0;
    width = area.clientWidth;
    if (!items.length) build(false);
    const { w, h } = items[0];
    const columns = Math.max(1, Math.min(3, Math.floor((width + GAP) / (w + GAP))));
    const rows = Math.ceil(items.length / columns);
    const spare = width - columns * w - (columns - 1) * GAP;
    const left = width < 600 ? spare / 2 : spare;
    items.forEach(({ el, body }, index) => {
      const x = left + (index % columns) * (w + GAP);
      const y = area.clientHeight - (rows - Math.floor(index / columns)) * (h + GAP);
      // El giro se normaliza para que la nota no dé vueltas de más al colocarse.
      const angle = Math.atan2(Math.sin(body.angle), Math.cos(body.angle));
      el.style.transition = "none";
      el.style.transform = `translate(${body.position.x - w / 2}px, ${body.position.y - h / 2}px) rotate(${angle}rad)`;
      void el.offsetWidth;
      el.style.transition = "";
      el.style.transform = `translate(${x}px, ${y}px) rotate(0rad)`;
      Body.setPosition(body, { x: x + w / 2, y: y + h / 2 });
      Body.setAngle(body, 0);
    });
  };

  const resize = new ResizeObserver(() => {
    if (area.clientWidth === width) return;
    if (loose) {
      build(true);
      run();
    } else if (items.length) {
      items = items.map((item) => ({ ...item, w: item.el.offsetWidth, h: item.el.offsetHeight }));
      tidy();
    }
  });
  const sight = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    run();
  });

  sight.observe(area);
  resize.observe(area);
  area.addEventListener("pointerdown", down);
  area.addEventListener("click", tap);
  window.addEventListener("pointermove", move);
  window.addEventListener("pointerup", release);
  window.addEventListener("pointercancel", release);

  return {
    scatter,
    tidy,
    destroy: () => {
      cancelAnimationFrame(frame);
      loose = false;
      sight.disconnect();
      resize.disconnect();
      area.removeEventListener("pointerdown", down);
      area.removeEventListener("click", tap);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", release);
      window.removeEventListener("pointercancel", release);
      Engine.clear(engine);
    },
  };
}

/** Un «ding» breve. Solo suena cuando alguien toca el timbre. */
function ding(audio: AudioContext) {
  [2093, 4186, 5588].forEach((frequency, index) => {
    const tone = audio.createOscillator();
    const volume = audio.createGain();
    const now = audio.currentTime;
    tone.frequency.value = frequency;
    volume.gain.setValueAtTime(0.06 / (index + 1), now);
    volume.gain.exponentialRampToValueAtTime(0.0001, now + 1.1 / (index + 1));
    tone.connect(volume).connect(audio.destination);
    tone.start(now);
    tone.stop(now + 1.2);
  });
}

export default function CounterNotes({
  notes,
  tidyLabel,
  messLabel,
  tidyShort,
  messShort,
  titleId,
  footer,
}: {
  notes: Note[];
  tidyLabel: string;
  messLabel: string;
  tidyShort: string;
  messShort: string;
  /** El titular que recibe la onda */
  titleId: string;
  footer: React.ReactNode;
}) {
  const area = useRef<HTMLUListElement>(null);
  const stage = useRef<Stage | null>(null);
  const audio = useRef<AudioContext | null>(null);
  const [tidy, setTidy] = useState(false);
  const [ready, setReady] = useState(false);
  const [rings, setRings] = useState(0);

  useEffect(() => {
    let cancelled = false;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    Promise.all([import("matter-js"), document.fonts.ready]).then(([module]) => {
      if (cancelled || !area.current) return;
      stage.current = createStage(module.default ?? module, area.current, (x, y, force) =>
        wave(document.getElementById(titleId), x, y, force),
      );
      if (reduced) {
        stage.current.tidy();
        setTidy(true);
      } else {
        stage.current.scatter();
      }
      setReady(true);
    });
    return () => {
      cancelled = true;
      stage.current?.destroy();
      stage.current = null;
    };
  }, [titleId]);

  const ring = (event: React.MouseEvent<HTMLButtonElement>) => {
    const bell = event.currentTarget.getBoundingClientRect();
    wave(document.getElementById(titleId), bell.left + 40, bell.top, 1);
    audio.current ??= new AudioContext();
    ding(audio.current);
    setRings((count) => count + 1);
    const next = !tidy;
    // Con movimiento reducido las notas ya están colocadas: solo se dan la vuelta.
    if (next) stage.current?.tidy();
    else if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) stage.current?.scatter();
    setTidy(next);
  };

  return (
    <>
      <div className="relative min-h-[232px] flex-1">
        <ul ref={area} data-ready={ready} data-orden={tidy} className="mesa">
          {notes.map(({ ask, solution }, index) => (
            <li key={ask} data-nota className="nota" style={{ "--i": index } as React.CSSProperties}>
              <span className="nota-giro">
                <span className={`nota-cara ${paper[index % paper.length]}`}>{ask}</span>
                <span className="nota-cara nota-dorso">{solution}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
      <div className="mostrador">
        <div className="marco flex flex-wrap items-center gap-x-3 gap-y-2.5 py-3 lg:gap-x-8 lg:flex-nowrap lg:py-7">
          {footer}
          <button
            type="button"
            onClick={ring}
            disabled={!ready}
            className="timbre group relative order-2 ml-auto flex shrink-0 min-h-14 cursor-pointer items-center gap-2 text-left max-[359px]:gap-1.5 font-bold leading-tight lg:order-3 lg:text-xl"
          >
            {rings > 0 && <span key={`onda-${rings}`} aria-hidden="true" className="onda" />}
            <svg key={rings} data-suena={rings > 0} viewBox="0 0 96 72" aria-hidden="true" className="w-14 shrink-0 max-[359px]:w-9 lg:w-21">
              <g className="timbre-pulsador">
                <rect x="43" y="4" width="10" height="18" fill="#121a2e" />
                <rect x="36" y="2" width="24" height="9" rx="4.5" fill="#121a2e" />
              </g>
              <path className="timbre-campana" d="M10 56a38 38 0 0 1 76 0Z" fill="#ffffff" stroke="#121a2e" strokeWidth="5" strokeLinejoin="round" />
              <rect x="3" y="56" width="90" height="13" rx="4" fill="#121a2e" />
            </svg>
            <span className="max-w-min underline lg:w-max lg:max-w-[13ch] decoration-2 underline-offset-4 group-hover:decoration-4">
              <span className="lg:hidden">{tidy ? messShort : tidyShort}</span>
              <span className="max-lg:hidden">{tidy ? messLabel : tidyLabel}</span>
            </span>
          </button>
        </div>
      </div>
    </>
  );
}
