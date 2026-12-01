"use client";

import { useState } from "react";
import { apps } from "@/lib/apps";
import { iconMap } from "@/lib/icons";
import { useWindowManager } from "@/components/window-manager";

export function DesktopIcons({ mobile }: { mobile: boolean }) {
  const { openApp } = useWindowManager();
  const [selected, setSelected] = useState<string | null>(null);

  if (mobile) return null;

  return (
    <div
      className="absolute bottom-28 right-4 top-10 z-[1] flex flex-col items-end gap-1"
      onPointerDown={() => setSelected(null)}
    >
      {apps.map((app) => {
        const Icon = iconMap[app.icon];
        const isSelected = selected === app.id;
        return (
          <button
            key={app.id}
            aria-label={`Open ${app.name}`}
            onPointerDown={(e) => {
              e.stopPropagation();
              setSelected(app.id);
            }}
            onClick={() => openApp(app.id)}
            className="group flex w-[76px] flex-col items-center gap-1 rounded-lg p-1.5 outline-none transition-colors duration-100"
          >
            <span
              className={`flex h-12 w-12 items-center justify-center rounded-xl border transition-all duration-150 ${
                isSelected
                  ? "border-accent bg-accent-soft text-accent-ink"
                  : "border-line-soft text-ink group-hover:border-line group-hover:bg-ink/5 group-hover:text-accent-ink"
              }`}
              style={{
                background: isSelected ? undefined : "color-mix(in srgb, var(--panel) 80%, transparent)",
                backdropFilter: "blur(8px)",
              }}
            >
              <Icon className="h-5 w-5" />
            </span>
            <span
              className={`text-[11px] font-medium leading-tight transition-colors duration-100 ${
                isSelected ? "text-ink" : "text-ink-muted group-hover:text-ink"
              }`}
              style={{ textShadow: "0 1px 3px rgba(0,0,0,0.25)" }}
            >
              {app.name}
            </span>
          </button>
        );
      })}
    </div>
  );
}
