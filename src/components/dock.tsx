"use client";

import { useLayoutEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { apps, type AppDef } from "@/lib/apps";
import { iconMap } from "@/lib/icons";
import { useWindowManager } from "@/components/window-manager";

const MAX_SCALE = 1.35;
const SPREAD = 110;
const PUSH = 18;

export function Dock({ mobile }: { mobile: boolean }) {
  const { windows, openApp } = useWindowManager();
  const mouseX = useMotionValue(Infinity);

  const openIds = new Set(windows.map((w) => w.appId));

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-[400] flex justify-center pb-1.5">
      <div
        onMouseMove={(e) => mouseX.set(e.clientX)}
        onMouseLeave={() => mouseX.set(Infinity)}
        className={`pointer-events-auto flex max-w-[calc(100vw-16px)] items-end gap-1.5 rounded-2xl border border-line-soft px-2.5 pb-1 pt-1 ${
          mobile ? "os-scroll overflow-x-auto" : ""
        }`}
        style={{
          background: "color-mix(in srgb, var(--panel) 75%, transparent)",
          backdropFilter: "blur(30px) saturate(1.5)",
          WebkitBackdropFilter: "blur(30px) saturate(1.5)",
        }}
      >
        {apps.map((app) => (
          <DockIcon
            key={app.id}
            app={app}
            mouseX={mouseX}
            open={openIds.has(app.id)}
            showTip={!mobile}
            onClick={() => openApp(app.id)}
          />
        ))}
      </div>
    </div>
  );
}

function DockIcon({
  app,
  mouseX,
  open,
  showTip,
  onClick,
}: {
  app: AppDef;
  mouseX: MotionValue<number>;
  open: boolean;
  showTip: boolean;
  onClick: () => void;
}) {
  const ref = useRef<HTMLButtonElement>(null);
  const [center, setCenter] = useState(Infinity);

  useLayoutEffect(() => {
    const measure = () => {
      const r = ref.current?.getBoundingClientRect();
      if (r) setCenter(r.left + r.width / 2);
    };
    const raf = requestAnimationFrame(measure);
    window.addEventListener("resize", measure);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", measure);
    };
  }, []);

  const distance = useTransform(mouseX, (v) => v - center);
  const influence = useTransform(
    distance,
    (v) => Math.max(0, 1 - Math.abs(v) / SPREAD),
  );
  // scale + push neighbors AWAY from the cursor (no overlap)
  const rawScale = useTransform(influence, (i) => 1 + i * (MAX_SCALE - 1));
  const rawOffset = useTransform(distance, (v) => {
    const infl = Math.max(0, 1 - Math.abs(v) / SPREAD);
    const dir = Math.abs(v) < 4 ? 0 : Math.sign(v);
    return -dir * infl * PUSH * Math.min(1, Math.abs(v) / 50);
  });
  const rawLift = useTransform(rawScale, [1, MAX_SCALE], [0, -6]);

  const scale = useSpring(rawScale, { duration: 0.22, bounce: 0 });
  const x = useSpring(rawOffset, { duration: 0.22, bounce: 0 });
  const lift = useSpring(rawLift, { duration: 0.22, bounce: 0 });

  const Icon = iconMap[app.icon];

  return (
    <div className="group/tip relative flex shrink-0 flex-col items-center">
      {showTip && (
        <div className="pointer-events-none absolute -top-9 left-1/2 z-10 -translate-x-1/2">
          <span
            className="block scale-95 rounded-md border border-line px-2 py-1 text-[11px] font-medium text-ink opacity-0 transition-all duration-150 ease-out group-hover/tip:scale-100 group-hover/tip:opacity-100"
            style={{ background: "var(--surface-raised)" }}
          >
            {app.name}
          </span>
        </div>
      )}
      <motion.button
        ref={ref}
        onClick={onClick}
        aria-label={app.name}
        style={{ scale, x, y: lift, transformOrigin: "50% 100%" }}
        whileTap={{ scale: 0.9 }}
        className="flex h-11 w-11 items-center justify-center rounded-xl border border-line-soft text-ink transition-colors duration-150 hover:text-accent-ink"
      >
        <span
          className="flex h-9 w-9 items-center justify-center rounded-[10px]"
          style={{
            background:
              "linear-gradient(to bottom, color-mix(in srgb, var(--surface-raised) 70%, transparent), color-mix(in srgb, var(--line-soft) 60%, transparent))",
          }}
        >
          <Icon className="h-[18px] w-[18px]" />
        </span>
      </motion.button>
      <span
        className={`mt-0.5 h-1 w-1 rounded-full transition-colors duration-200 ${
          open ? "bg-accent" : "bg-transparent"
        }`}
        aria-hidden
      />
    </div>
  );
}