"use client";

import { useTheme } from "next-themes";
import { identity } from "@/lib/data";
import { useMounted } from "@/lib/use-mounted";

const OPTIONS = [
  { value: "system", label: "System", desc: "Match your device" },
  { value: "light", label: "Light", desc: "Daylight mode" },
  { value: "dark", label: "Dark", desc: "Night builder mode" },
] as const;

export function SettingsApp() {
  const { theme, setTheme } = useTheme();
  const mounted = useMounted();

  const replayBoot = () => {
    try {
      sessionStorage.removeItem("krrishos-booted");
    } catch {}
    window.dispatchEvent(new Event("krrishos-replay-boot"));
  };

  return (
    <div className="p-6 sm:p-7">
      <div className="text-[11px] font-medium uppercase tracking-wider text-ink-faint">
        appearance
      </div>
      <div className="mt-3 grid grid-cols-3 gap-2">
        {OPTIONS.map((opt) => {
          const selected = mounted && theme === opt.value;
          return (
            <button
              key={opt.value}
              onClick={() => setTheme(opt.value)}
              aria-pressed={selected}
              className={`rounded-xl border px-3 py-3 text-left transition-colors duration-150 ${
                selected
                  ? "border-accent bg-accent-soft"
                  : "border-line-soft hover:border-line"
              }`}
            >
              <div
                className={`text-[13px] font-medium ${
                  selected ? "text-accent-ink" : "text-ink"
                }`}
              >
                {opt.label}
              </div>
              <div className="mt-0.5 text-[10px] leading-snug text-ink-muted">
                {opt.desc}
              </div>
              <div className="mt-2 flex h-8 overflow-hidden rounded-md border border-line-soft">
                {opt.value === "light" ? (
                  <div className="flex-1 bg-[#eceaf2]" />
                ) : opt.value === "dark" ? (
                  <div className="flex-1 bg-[#14121c]" />
                ) : (
                  <>
                    <div className="flex-1 bg-[#eceaf2]" />
                    <div className="flex-1 bg-[#14121c]" />
                  </>
                )}
              </div>
            </button>
          );
        })}
      </div>

      <div className="mt-7 border-t border-line-soft pt-5">
        <div className="text-[11px] font-medium uppercase tracking-wider text-ink-faint">
          system
        </div>
        <button
          onClick={replayBoot}
          className="mt-3 rounded-lg border border-line-soft px-3 py-1.5 text-[13px] font-medium text-ink transition-colors duration-150 hover:border-line hover:bg-accent-soft"
        >
          Replay boot sequence
        </button>
        <div className="mt-2 text-[10px] text-ink-muted">
          relaunches the KrrishOS startup sequence
        </div>
      </div>

      <div className="mt-7 border-t border-line-soft pt-5 text-[11px] leading-relaxed text-ink-faint">
        {identity.osVersion} · built by {identity.name} with Next.js, Framer Motion and
        too much coffee. No cookies were harmed on this website.
      </div>
    </div>
  );
}
