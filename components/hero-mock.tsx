"use client";

import { useState, type CSSProperties, type MouseEvent } from "react";
import { Bot, Check, Hash, RefreshCw } from "lucide-react";

function AppBadge() {
  return (
    <span className="flex items-center rounded bg-[#5865f2] px-1 py-px text-[10px] font-medium text-white">
      <Check className="mr-1 size-3 self-center" /> APP
    </span>
  );
}

function HoneypotAvatar({ sizeClass }: { sizeClass: string }) {
  return (
    <div className={`${sizeClass} shrink-0 overflow-hidden rounded-full bg-primary/15`}>
      <img src="/honeypot.svg" alt="" className="size-full object-contain p-0.5" />
    </div>
  );
}

// Fixed burst pattern for Kicks-button clicks (computed once).
const PARTICLE_OFFSETS = Array.from({ length: 9 }, (_, i) => {
  const angle = (i / 9) * Math.PI * 2;
  const dist = 30 + (i % 3) * 8;
  return {
    tx: Math.cos(angle) * dist,
    ty: Math.sin(angle) * dist - 8,
    size: 4 + (i % 3) * 2,
  };
});

/**
 * The #honeypot channel as it really looks — the default Components V2
 * warning embed, then a spammer posts, gets struck through/deleted,
 * and Honeypot posts the ban. Everything motion-related is pure CSS
 * (globals.css): the sequence only runs while the hero flip checkbox
 * is checked. Replay remounts the event stack via `run` state: run 0
 * (the switch) uses the patient delays, later runs get the fast ones
 * (.hero-mock-fast in globals.css). JS also owns the kick count
 * (ticked by the ban animation's animationend) and particle bursts.
 */
export function HeroMock() {
  const [kicks, setKicks] = useState(128);
  const [run, setRun] = useState(0);
  const [burst, setBurst] = useState<{ id: number; x: number; y: number } | null>(null);

  // Clicking the Kicks button is pure celebration — the count only moves
  // when the mock spammer actually lands a kick (onBanAnimationEnd below).
  // Rapid clicks simply replace the single burst.
  const onKicksClick = (e: MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const id = Date.now();
    setBurst({
      id,
      x: e.clientX ? e.clientX - rect.left : rect.width / 2,
      y: e.clientY ? e.clientY - rect.top : rect.height / 2,
    });
    window.setTimeout(() => setBurst((b) => (b?.id === id ? null : b)), 900);
  };

  // The ban message's entrance ending = the ban landed: tick the count.
  // (Interrupted runs never fire animationend, so this stays exactly
  // once per completed kick with no guard state needed.)
  const onBanAnimationEnd = () => {
    setKicks((k) => k + 1);
  };

  return (
    <div className="hero-mock relative z-10 w-full max-w-md overflow-hidden rounded-xl border border-border bg-card text-left shadow-xl">
      <div className="flex items-center gap-1.5 border-b border-border px-3 py-2.5">
        <Hash className="size-4 text-primary" />
        <span className="text-sm font-semibold text-foreground">honeypot</span>
        <span aria-hidden="true" className="mx-1 h-4 w-px bg-border" />
        <button
          type="button"
          onClick={() => setRun((r) => r + 1)}
          aria-label="Replay animation"
          title="Replay animation"
          className="hero-mock-replay-btn cursor-pointer rounded-md p-1 text-muted-foreground transition hover:bg-surface-hover hover:text-foreground active:scale-90"
        >
          <RefreshCw className="size-3.5" />
        </button>
      </div>

      <div className="space-y-3 p-3">
        {/* The actual default warning embed (Components V2), as sent
            by honeypotWarningMessage() with the default softban action */}
        <div className="flex gap-2.5">
          <HoneypotAvatar sizeClass="size-10" />
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1.5">
              <span className="text-sm font-medium text-foreground">Honeypot</span>
              <AppBadge />
              <span className="text-[11px] text-muted-foreground">Today at 12:00 PM</span>
            </div>

            <div className="mt-1.5 rounded-lg border border-border bg-background/50 p-3.5">
              <div className="flex gap-3">
                <div className="min-w-0 flex-1">
                  <p className="text-[15px] leading-tight font-bold text-foreground">
                    DO NOT SEND MESSAGES IN THIS CHANNEL
                  </p>
                  <p className="mt-1.5 text-sm leading-snug text-foreground/90">
                    This channel is used to catch spam bots. Any messages sent here will result in{" "}
                    <strong>a softban</strong>.
                  </p>
                </div>
                {/* Pure-CSS expand toggle: this checkbox IS the thumbnail
                    (styled in globals.css, keyboard-toggleable); its clone
                    overlay label below it covers the whole mockup box.
                    The thumbnail itself always stays in place. */}
                <input
                  id="hero-mock-thumb-toggle"
                  type="checkbox"
                  aria-label="Expand honeypot thumbnail"
                  className="hero-mock-thumb-toggle"
                />
                <label
                  htmlFor="hero-mock-thumb-toggle"
                  aria-hidden="true"
                  className="hero-mock-thumb-clone"
                >
                  <span className="hero-mock-thumb-backdrop" />
                  <span className="hero-mock-thumb-icon">
                    <img src="/honeypot.svg" alt="" className="h-full w-full object-contain" />
                  </span>
                </label>
              </div>
              <div className="mt-3">
                <button
                  type="button"
                  onClick={onKicksClick}
                  aria-label={`Kicks: ${kicks}`}
                  className="relative inline-flex cursor-pointer items-center gap-1.5 rounded-md bg-surface-hover px-3 py-1.5 text-sm font-medium text-foreground transition hover:brightness-110 active:scale-95"
                >
                  🍯 Kicks: {kicks}
                  {burst &&
                    PARTICLE_OFFSETS.map((part, i) => (
                      <span
                        key={`${burst.id}-${i}`}
                        aria-hidden="true"
                        className="hero-mock-particle"
                        style={
                          {
                            left: burst.x,
                            top: burst.y,
                            width: part.size,
                            height: part.size,
                            animationDelay: `${i * 18}ms`,
                            "--tx": `${part.tx}px`,
                            "--ty": `${part.ty}px`,
                          } as CSSProperties
                        }
                      />
                    ))}
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 text-[10px] text-muted-foreground">
          <span className="h-px flex-1 bg-border" />
          Today
          <span className="h-px flex-1 bg-border" />
        </div>

        {/* Event stack (both messages always laid out, so nothing jumps):
            spam arrives and stays — struck through in red, dimmed — then
            Honeypot posts the log message below it, like a real channel. */}
        <div key={run} className={`hero-mock-events space-y-3${run > 0 ? " hero-mock-fast" : ""}`}>
          <div className="hero-mock-spammer flex gap-2">
            <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-surface-hover">
              <Bot className="size-4 text-muted-foreground" />
            </div>
            <div>
              <div className="flex items-center gap-1">
                <span className="hero-mock-strike-line text-sm font-medium text-foreground">
                  Spammer <span className="text-xs text-muted-foreground">#1337</span>
                </span>
              </div>
              <p className="text-xs leading-snug text-muted-foreground">
                <span className="hero-mock-strike-line">Get some free crypto</span>
                <br />
                <span className="hero-mock-strike-line">from MrBeast! $$</span>
              </p>
            </div>
          </div>

          <div className="hero-mock-ban flex gap-2" onAnimationEnd={onBanAnimationEnd}>
            <HoneypotAvatar sizeClass="size-8" />
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <span className="text-sm font-medium text-foreground">Honeypot</span>
                <AppBadge />
              </div>
              {/* Log message, boiled down to the essentials: mention + kicked */}
              <p className="text-[13px] leading-snug text-foreground">
                <span className="rounded bg-primary/15 px-1 py-px font-medium text-primary">
                  @spammer
                </span>{" "}
                was kicked for triggering the honeypot.
              </p>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}
