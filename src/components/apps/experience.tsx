"use client";

import { experience } from "@/lib/data";

export function ExperienceApp() {
  return (
    <div className="p-6 sm:p-7">
      <div className="space-y-6">
        {experience.map((e) => (
          <div key={e.org} className="relative pl-5">
            <span
              className="absolute left-0 top-2 h-2 w-2 rounded-full border-2 border-[color:var(--surface-solid)]"
              style={{ background: e.current ? "var(--accent)" : "var(--ink-faint)" }}
              aria-hidden
            />
            <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
              <span className="text-[15px] font-semibold tracking-tight text-ink">
                {e.org}
              </span>
              <span className="text-[13px] text-accent-ink">{e.role}</span>
              <span className="ml-auto font-mono text-[10px] text-ink-faint">
                {e.period}
              </span>
            </div>
            <p className="mt-1 text-[13px] leading-snug text-ink-muted">{e.summary}</p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {e.metrics.map((m) => (
                <span
                  key={m}
                  className="rounded-md border border-accent-soft bg-accent-soft px-1.5 py-0.5 font-mono text-[10px] font-medium text-accent-ink"
                >
                  {m}
                </span>
              ))}
              {e.stack.map((s) => (
                <span
                  key={s}
                  className="rounded-md border border-line-soft px-1.5 py-0.5 font-mono text-[10px] text-ink-muted"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
