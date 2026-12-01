"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useTheme } from "next-themes";
import { KrrishLogo, MoonIcon, SunIcon } from "@/lib/icons";
import { useWindowManager } from "@/components/window-manager";

const MENU_EASE = [0.23, 1, 0.32, 1] as const;

export function MenuBar({
  onReplayBoot,
  activeAppName,
}: {
  onReplayBoot: () => void;
  activeAppName?: string;
}) {
  const { openApp } = useWindowManager();
  const [open, setOpen] = useState(false);
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!barRef.current?.contains(e.target as Node)) setOpen(false);
    };
    window.addEventListener("pointerdown", onDown);
    return () => window.removeEventListener("pointerdown", onDown);
  }, [open]);

  return (
    <div
      ref={barRef}
      className="fixed inset-x-0 top-0 z-[500] flex h-7 items-stretch justify-between border-b border-line-soft text-[13px]"
      style={{
        background: "var(--panel)",
        backdropFilter: "blur(30px) saturate(1.5)",
        WebkitBackdropFilter: "blur(30px) saturate(1.5)",
      }}
    >
      <div className="flex items-stretch">
        <div className="relative flex items-stretch">
          <button
            className="flex items-center gap-1.5 px-3 transition-colors duration-100 hover:bg-ink/5 active:bg-ink/10"
            onClick={() => setOpen((o) => !o)}
            aria-label="KrrishOS menu"
            aria-expanded={open}
          >
            <KrrishLogo className="h-4 w-4" />
          </button>
          <AnimatePresence>
            {open && (
              <motion.div
                initial={{ opacity: 0, y: -4, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -2, scale: 0.99, transition: { duration: 0.1 } }}
                transition={{ duration: 0.15, ease: MENU_EASE }}
                className="absolute left-0 top-full mt-1 origin-top-left rounded-lg border border-line p-1 shadow-[var(--shadow-window)]"
                style={{ background: "var(--surface-raised)", width: 200, backdropFilter: "blur(28px)" }}
                role="menu"
              >
                <button
                  role="menuitem"
                  className="block w-full rounded-md px-2.5 py-1.5 text-left text-[13px] transition-colors duration-75 hover:bg-accent hover:text-[#16120a]"
                  onClick={() => {
                    openApp("about");
                    setOpen(false);
                  }}
                >
                  About This Krrish
                </button>
                <button
                  role="menuitem"
                  className="block w-full rounded-md px-2.5 py-1.5 text-left text-[13px] transition-colors duration-75 hover:bg-accent hover:text-[#16120a]"
                  onClick={() => {
                    openApp("settings");
                    setOpen(false);
                  }}
                >
                  Settings…
                </button>
                <div className="mx-2 my-1 border-t border-line-soft" />
                <button
                  role="menuitem"
                  className="block w-full rounded-md px-2.5 py-1.5 text-left text-[13px] transition-colors duration-75 hover:bg-accent hover:text-[#16120a]"
                  onClick={() => {
                    setOpen(false);
                    onReplayBoot();
                  }}
                >
                  Replay Boot
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        <span className="pointer-events-none flex items-center px-2 font-medium text-ink">
          {activeAppName ?? "KrrishOS"}
        </span>
      </div>
      <div className="flex items-center gap-1 pr-1.5">
        <ThemeToggleButton />
        <Clock />
      </div>
    </div>
  );
}

function ThemeToggleButton() {
  const { setTheme } = useTheme();
  /** optimistic: KrrishOS defaults to light */
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const el = document.documentElement;
    const raf = requestAnimationFrame(() =>
      setIsDark(el.classList.contains("dark")),
    );
    const obs = new MutationObserver(() =>
      setIsDark(el.classList.contains("dark")),
    );
    obs.observe(el, { attributes: true, attributeFilter: ["class"] });
    return () => {
      cancelAnimationFrame(raf);
      obs.disconnect();
    };
  }, []);

  return (
    <button
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="flex h-6 w-7 items-center justify-center rounded-md text-ink-muted transition-colors duration-100 hover:bg-ink/5 hover:text-ink"
    >
      {isDark ? <SunIcon className="h-3.5 w-3.5" /> : <MoonIcon className="h-3.5 w-3.5" />}
    </button>
  );
}

function Clock() {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    const raf = requestAnimationFrame(() => setNow(new Date()));
    const t = setInterval(() => setNow(new Date()), 30_000);
    return () => {
      cancelAnimationFrame(raf);
      clearInterval(t);
    };
  }, []);

  return (
    <span
      className="px-2 text-[13px] tabular-nums text-ink"
      suppressHydrationWarning
      aria-hidden={!now}
    >
      {now
        ? now.toLocaleDateString("en-US", { weekday: "short", day: "numeric", month: "short" }) +
          "  " +
          now.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" })
        : "-- --"}
    </span>
  );
}
