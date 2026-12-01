"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { KrrishLogo } from "@/lib/icons";

const SESSION_KEY = "krrishos-booted";

const LOG_LINES = [
  "mounting /dev/krrish ................ ok",
  "loading agents (3 running) ......... ok",
  "syncing sats ....................... ok",
  "warming llm prompts ................ ok",
  "starting desktop ................... ok",
];

const BOOT_MS = 1600;

export function BootScreen({ onDone }: { onDone: () => void }) {
  const [percent, setPercent] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const doneRef = useRef(false);

  const finish = () => {
    if (doneRef.current) return;
    doneRef.current = true;
    try {
      sessionStorage.setItem(SESSION_KEY, "1");
    } catch {}
    setLeaving(true);
    window.setTimeout(onDone, 320);
  };

  useEffect(() => {
    let skipped = false;
    try {
      skipped = sessionStorage.getItem(SESSION_KEY) === "1";
    } catch {}

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (skipped || reduce) {
      const raf = requestAnimationFrame(() => setPercent(100));
      const t = window.setTimeout(finish, reduce ? 120 : 200);
      return () => {
        cancelAnimationFrame(raf);
        window.clearTimeout(t);
      };
    }

    const start = performance.now();
    const tick = () => {
      const p = Math.min(100, Math.round(((performance.now() - start) / BOOT_MS) * 100));
      setPercent(p);
      if (p >= 100) {
        window.setTimeout(finish, 260);
      } else {
        raf = requestAnimationFrame(tick);
      }
    };
    let raf = requestAnimationFrame(tick);

    const skip = () => finish();
    window.addEventListener("pointerdown", skip);
    window.addEventListener("keydown", skip);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointerdown", skip);
      window.removeEventListener("keydown", skip);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <AnimatePresence>
      {!leaving && (
        <motion.div
          className="fixed inset-0 z-[1000] flex flex-col items-center justify-center bg-[#1d1728]"
          exit={{ opacity: 0, transition: { duration: 0.3, ease: [0.23, 1, 0.32, 1] } }}
        >
          <KrrishLogo className="h-14 w-14" />
          <div className="mt-4 text-sm font-medium tracking-wide text-zinc-200">KrrishOS</div>
          <div className="mt-0.5 font-mono text-[10px] text-zinc-500">26.1 (Elip)</div>

          <div className="mt-8 flex w-60 items-center gap-3">
            <div className="h-1 flex-1 overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full rounded-full bg-[#f7931a]"
                style={{ width: `${percent}%` }}
              />
            </div>
            <span className="w-9 text-right font-mono text-[10px] tabular-nums text-zinc-500">
              {percent}%
            </span>
          </div>
          <div className="mt-2 font-mono text-[10px] text-zinc-600">
            setting up your KrrishOS — click to skip
          </div>

          <div className="pointer-events-none absolute bottom-5 left-5 font-mono text-[10px] leading-relaxed text-zinc-700">
            {LOG_LINES.map((line, i) => (
              <div
                key={line}
                className="boot-line"
                style={{ animationDelay: `${120 + i * 240}ms` }}
              >
                {line}
              </div>
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
