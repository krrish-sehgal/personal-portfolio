"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
} from "react";
import type { AppId } from "@/lib/apps";

export type WinState = {
  key: string;
  appId: AppId;
  z: number;
  minimized: boolean;
  maximized: boolean;
  /** cascade offset for spawn position */
  cascade: number;
};

type WindowManagerValue = {
  windows: WinState[];
  activeKey: string | null;
  openApp: (appId: AppId) => void;
  close: (key: string) => void;
  minimize: (key: string) => void;
  toggleMaximize: (key: string) => void;
  restore: (key: string) => void;
  focus: (key: string) => void;
};

const WindowManagerContext = createContext<WindowManagerValue | null>(null);

export function WindowManagerProvider({ children }: { children: React.ReactNode }) {
  const [windows, setWindows] = useState<WinState[]>([]);
  const zCounter = useRef(10);
  const keyCounter = useRef(0);

  const focus = useCallback((key: string) => {
    zCounter.current += 1;
    const z = zCounter.current;
    setWindows((ws) =>
      ws.map((w) => (w.key === key ? { ...w, z } : w)),
    );
  }, []);

  const restore = useCallback(
    (key: string) => {
      setWindows((ws) =>
        ws.map((w) => (w.key === key ? { ...w, minimized: false } : w)),
      );
      focus(key);
    },
    [focus],
  );

  const openApp = useCallback(
    (appId: AppId) => {
      setWindows((ws) => {
        const existing = ws.find((w) => w.appId === appId);
        zCounter.current += 1;
        if (existing) {
          return ws.map((w) =>
            w.key === existing.key
              ? { ...w, minimized: false, z: zCounter.current }
              : w,
          );
        }
        keyCounter.current += 1;
        return [
          ...ws,
          {
            key: `${appId}-${keyCounter.current}`,
            appId,
            z: zCounter.current,
            minimized: false,
            maximized: false,
            cascade: ws.length % 6,
          },
        ];
      });
    },
    [],
  );

  const close = useCallback((key: string) => {
    setWindows((ws) => ws.filter((w) => w.key !== key));
  }, []);

  const minimize = useCallback((key: string) => {
    setWindows((ws) =>
      ws.map((w) => (w.key === key ? { ...w, minimized: true } : w)),
    );
  }, []);

  const toggleMaximize = useCallback((key: string) => {
    setWindows((ws) =>
      ws.map((w) => (w.key === key ? { ...w, maximized: !w.maximized } : w)),
    );
  }, []);

  const activeKey = useMemo(() => {
    let best: WinState | null = null;
    for (const w of windows) {
      if (w.minimized) continue;
      if (!best || w.z > best.z) best = w;
    }
    return best?.key ?? null;
  }, [windows]);

  const value = useMemo(
    () => ({
      windows,
      activeKey,
      openApp,
      close,
      minimize,
      toggleMaximize,
      restore,
      focus,
    }),
    [windows, activeKey, openApp, close, minimize, toggleMaximize, restore, focus],
  );

  return (
    <WindowManagerContext.Provider value={value}>
      {children}
    </WindowManagerContext.Provider>
  );
}

export function useWindowManager(): WindowManagerValue {
  const ctx = useContext(WindowManagerContext);
  if (!ctx) throw new Error("useWindowManager must be used inside WindowManagerProvider");
  return ctx;
}
