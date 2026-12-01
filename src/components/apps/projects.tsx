"use client";

import { projects } from "@/lib/data";

export function ProjectsApp() {
  return (
    <div className="p-6 sm:p-7">
      <div className="text-[11px] font-medium uppercase tracking-wider text-ink-faint">
        things I&apos;ve built
      </div>
      <div className="mt-4 divide-y divide-[color:var(--line-soft)]">
        {projects.map((p) => (
          <div key={p.name} className="group py-4 first:pt-0">
            <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
              <span className="font-mono text-[15px] font-semibold text-ink transition-colors duration-150 group-hover:text-accent-ink">
                {p.name}
              </span>
              <span className="text-sm text-ink-muted">{p.tagline}</span>
              {p.status === "active" ? (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-accent-soft bg-accent-soft px-2 py-0.5 text-[10px] font-medium text-accent-ink">
                  <span className="h-1 w-1 rounded-full bg-accent" />
                  active
                </span>
              ) : (
                <span className="rounded-full border border-line-soft px-2 py-0.5 text-[10px] text-ink-faint">
                  shipped
                </span>
              )}
            </div>
            <p className="mt-1.5 max-w-[60ch] text-[13px] leading-relaxed text-ink-muted">
              {p.description}
            </p>
            <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
              {p.stack.map((s) => (
                <span
                  key={s}
                  className="rounded-md border border-line-soft px-1.5 py-0.5 font-mono text-[10px] text-ink-muted"
                >
                  {s}
                </span>
              ))}
              {p.links.length > 0 && (
                <span className="ml-auto flex gap-3">
                  {p.links.map((l) => (
                    <a
                      key={l.label}
                      href={l.href}
                      target="_blank"
                      rel="noopener"
                      className="text-xs font-medium text-accent-ink underline decoration-accent-soft decoration-2 underline-offset-2 transition-colors duration-150 hover:decoration-accent"
                    >
                      {l.label}
                    </a>
                  ))}
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
