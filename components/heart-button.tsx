"use client";

import { useRef, useState, type CSSProperties } from "react";
import { Heart } from "lucide-react";

type Particle = {
  id: number;
  tx: number;
  ty: number;
  rot: number;
  size: number;
};

export function HeartButton() {
  const [particles, setParticles] = useState<Particle[]>([]);
  const [popKey, setPopKey] = useState(0);
  const nextId = useRef(0);

  const onClick = () => {
    setPopKey((key) => key + 1);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const base = nextId.current;
    nextId.current += 9;
    const fresh: Particle[] = Array.from({ length: 9 }, (_, i) => {
      const angle = (i / 9) * Math.PI * 2 + Math.random() * 0.5;
      const dist = 36 + Math.random() * 30;
      return {
        id: base + i,
        tx: Math.cos(angle) * dist,
        ty: Math.sin(angle) * dist - 26,
        rot: Math.random() * 60 - 30,
        size: 11 + Math.random() * 7,
      };
    });
    const ids = new Set(fresh.map((p) => p.id));
    setParticles((prev) => [...prev, ...fresh]);
    window.setTimeout(() => {
      setParticles((prev) => prev.filter((p) => !ids.has(p.id)));
    }, 1000);
  };

  return (
    <span className="relative inline-flex items-center">
      <button
        type="button"
        onClick={onClick}
        aria-label="Send a little love"
        className="inline-flex cursor-pointer items-center justify-center rounded-full"
      >
        <span key={popKey} className={popKey > 0 ? "heart-pop inline-flex" : "inline-flex"}>
          <Heart className="size-4 fill-primary text-primary">
            <text><tspan fontSize="0" fill="transparent" opacity="0">🧡</tspan></text>
          </Heart>
        </span>
      </button>
      {particles.map((p) => (
        <Heart
          key={p.id}
          aria-hidden="true"
          className="heart-particle pointer-events-none absolute left-1/2 top-1/2 fill-primary text-primary"
          style={
            {
              width: p.size,
              height: p.size,
              marginLeft: -p.size / 2,
              marginTop: -p.size / 2,
              "--tx": `${p.tx}px`,
              "--ty": `${p.ty}px`,
              "--rot": `${p.rot}deg`,
            } as CSSProperties
          }
        />
      ))}
    </span>
  );
}
