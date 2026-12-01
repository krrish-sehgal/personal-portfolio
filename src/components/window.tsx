"use client";

import { useEffect, useLayoutEffect, useRef, type ReactNode, type RefObject } from "react";
import { animate, motion, useDragControls, useMotionValue } from "framer-motion";
import type { AppDef } from "@/lib/apps";
import type { WinState } from "@/components/window-manager";
import { useWindowManager } from "@/components/window-manager";

const SPRING = { type: "spring", duration: 0.42, bounce: 0.14 } as const;

type Props = {
  win: WinState;
  app: AppDef;
  mobile: boolean;
  boundsRef: RefObject<HTMLDivElement | null>;
  children: ReactNode;
};

export function Window({ win, app, mobile, boundsRef, children }: Props) {
  const { close, minimize, toggleMaximize, focus, activeKey } = useWindowManager();
  const dragControls = useDragControls();

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const w = useMotionValue(0);
  const h = useMotionValue(0);

  const rootRef = useRef<HTMLDivElement>(null);
  /** default (non-maximized) rect, captured on first layout */
  const defaultRect = useRef({ x: 0, y: 0, w: 0, h: 0 });
  const firstLayout = useRef(true);

  useLayoutEffect(() => {
    const b = boundsRef.current?.getBoundingClientRect();
    if (!b) return;
    const width = Math.min(app.width, Math.max(320, b.width - 24));
    const height = Math.min(app.height, Math.max(240, b.height - 140));
    if (mobile) {
      defaultRect.current = {
        x: 8,
        y: 36,
        w: b.width - 16,
        h: b.height - 36 - 96,
      };
    } else {
      const cx = (b.width - width) / 2 + (win.cascade - 2.5) * 26;
      const cy = Math.max(40, (b.height - height) / 2 - 24 + win.cascade * 22);
      defaultRect.current = { x: cx, y: cy, w: width, h: height };
    }
    const r = defaultRect.current;
    x.set(r.x);
    y.set(r.y);
    w.set(r.w);
    h.set(r.h);
    firstLayout.current = false;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [app.width, app.height, mobile, win.cascade]);

  useEffect(() => {
    const b = boundsRef.current?.getBoundingClientRect();
    if (!b || firstLayout.current) return;
    if (mobile) return;
    const r = defaultRect.current;
    const target = win.maximized
      ? { x: 8, y: 36, w: b.width - 16, h: b.height - 36 - 92 }
      : r;
    animate(x, target.x, SPRING);
    animate(y, target.y, SPRING);
    animate(w, target.w, SPRING);
    animate(h, target.h, SPRING);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [win.maximized, mobile]);

  /** keep window inside bounds after a drag */
  const clampIntoBounds = () => {
    const b = boundsRef.current?.getBoundingClientRect();
    if (!b) return;
    const cw = w.get();
    const cx = x.get();
    const cy = y.get();
    x.set(Math.min(Math.max(cx, 56 - cw), b.width - 56));
    y.set(Math.min(Math.max(cy, 32), b.height - 48));
  };

  const startResize = (e: React.PointerEvent) => {
    if (mobile || win.maximized) return;
    e.preventDefault();
    e.stopPropagation();
    const target = e.currentTarget as HTMLElement;
    target.setPointerCapture(e.pointerId);
    const startX = e.clientX;
    const startY = e.clientY;
    const startW = w.get();
    const startH = h.get();
    const move = (ev: PointerEvent) => {
      w.set(Math.max(app.minWidth, startW + ev.clientX - startX));
      h.set(Math.max(app.minHeight, startH + ev.clientY - startY));
    };
    const up = () => {
      target.removeEventListener("pointermove", move);
      target.removeEventListener("pointerup", up);
    };
    target.addEventListener("pointermove", move);
    target.addEventListener("pointerup", up);
  };

  const isActive = activeKey === win.key;

  return (
    <motion.div
      ref={rootRef}
      className={`absolute left-0 top-0 flex flex-col overflow-hidden rounded-xl border ${
        isActive
          ? "border-line shadow-[var(--shadow-window)]"
          : "border-line-soft shadow-[var(--shadow-window-idle)]"
      } ${win.minimized ? "pointer-events-none" : ""}`}
      style={{
        x,
        y,
        width: w,
        height: h,
        zIndex: win.z,
        background: "var(--surface)",
        backdropFilter: "blur(28px) saturate(1.4)",
        WebkitBackdropFilter: "blur(28px) saturate(1.4)",
        transformOrigin: "50% 92%",
      }}
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: win.minimized ? 0 : 1, scale: win.minimized ? 0.3 : 1 }}
      exit={{ opacity: 0, scale: 0.94 }}
      transition={SPRING}
      drag={!mobile}
      dragListener={false}
      dragControls={dragControls}
      dragMomentum={false}
      dragElastic={0}
      dragConstraints={boundsRef}
      onDragEnd={clampIntoBounds}
      onPointerDownCapture={() => {
        if (!isActive) focus(win.key);
      }}
      data-active={isActive}
      role="dialog"
      aria-label={app.windowTitle}
    >
      {/* title bar */}
      <div
        className="window-chrome group relative flex h-9 shrink-0 items-center gap-2 border-b border-line-soft px-3 select-none"
        onPointerDown={(e) => {
          if (mobile) return;
          if ((e.target as HTMLElement).closest("button")) return;
          dragControls.start(e);
        }}
        onDoubleClick={() => {
          if (!mobile) toggleMaximize(win.key);
        }}
      >
        <div className="flex items-center gap-2">
          <TrafficLight
            color="#ff5f57"
            label="Close"
            glyph={
              <path d="M4.6 4.6l6.8 6.8M11.4 4.6l-6.8 6.8" stroke="#4d0000" strokeWidth="1.4" strokeLinecap="round" />
            }
            onClick={() => close(win.key)}
          />
          <TrafficLight
            color="#febc2e"
            label="Minimize"
            glyph={<path d="M3.6 8h8.8" stroke="#6a4b00" strokeWidth="1.4" strokeLinecap="round" />}
            onClick={() => minimize(win.key)}
          />
          <TrafficLight
            color="#28c840"
            label={win.maximized ? "Restore" : "Maximize"}
            glyph={
              win.maximized ? (
                <path d="M5.5 10.5l5-5M10.5 10.5v-4.6h-4.6" stroke="#003d10" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
              ) : (
                <path d="M4.8 11.2V7.6a1.6 1.6 0 0 1 1.6-1.6h3.6" stroke="#003d10" strokeWidth="1.4" strokeLinecap="round" />
              )
            }
            onClick={() => toggleMaximize(win.key)}
          />
        </div>
        <span
          className={`pointer-events-none absolute inset-x-0 text-center text-xs font-medium text-ink-muted ${
            isActive ? "" : "opacity-70"
          }`}
        >
          {app.windowTitle}
        </span>
      </div>

      {/* content */}
      <div className="os-scroll min-h-0 flex-1 overflow-y-auto overflow-x-hidden">
        {children}
      </div>

      {/* resize handle */}
      {!mobile && !win.maximized && (
        <div
          className="absolute bottom-0 right-0 z-10 h-4 w-4 cursor-nwse-resize touch-none"
          onPointerDown={startResize}
          aria-hidden
        >
          <svg viewBox="0 0 16 16" className="h-full w-full text-ink-faint">
            <path d="M14 8L8 14M14 12l-2 2" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
          </svg>
        </div>
      )}
    </motion.div>
  );
}

function TrafficLight({
  color,
  label,
  glyph,
  onClick,
}: {
  color: string;
  label: string;
  glyph: ReactNode;
  onClick: () => void;
}) {
  return (
    <button
      aria-label={label}
      onClick={onClick}
      onPointerDown={(e) => e.stopPropagation()}
      className="flex h-3.5 w-3.5 items-center justify-center rounded-full transition-transform duration-100 active:scale-90"
      style={{ backgroundColor: color }}
    >
      <svg viewBox="0 0 16 16" className="h-3.5 w-3.5 opacity-0 transition-opacity duration-125 group-hover:opacity-100">
        {glyph}
      </svg>
    </button>
  );
}
