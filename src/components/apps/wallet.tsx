"use client";

import { achievements, programs } from "@/lib/data";

export function WalletApp() {
  return (
    <div className="p-6 sm:p-7">
      <div className="text-[11px] font-medium uppercase tracking-wider text-ink-faint">
        open source programs
      </div>
      <div className="mt-3 grid gap-2">
        {programs.map((p) => (
          <div
            key={p.name}
            className="flex items-center gap-3.5 rounded-xl border border-line-soft px-3.5 py-3 transition-colors duration-150 hover:border-line"
          >
            <div
              className="flex h-11 w-11 shrink-0 flex-col items-center justify-center rounded-full border-2 border-accent text-accent-ink"
              aria-hidden
            >
              <span className="font-mono text-[13px] font-semibold leading-none">
                {p.year.slice(2)}
              </span>
              <span className="font-mono text-[7px] uppercase tracking-wider">
                {p.year.slice(0, 2)}
              </span>
            </div>
            <div className="min-w-0">
              <div className="text-sm font-medium text-ink">{p.name}</div>
              <div className="text-[11px] text-accent-ink">{p.org}</div>
              <div className="mt-0.5 truncate text-[11px] text-ink-muted">{p.detail}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 text-[11px] font-medium uppercase tracking-wider text-ink-faint">
        bounties & wins
      </div>
      <div className="mt-2 divide-y divide-[color:var(--line-soft)]">
        {achievements.map((a) => {
          const body = (
            <>
              <div className="flex items-baseline gap-2.5">
                <span className="font-mono text-[10px] text-ink-faint">{a.year}</span>
                <span className="text-sm font-medium text-ink">{a.title}</span>
                <span className="ml-auto shrink-0 font-mono text-[11px] font-medium text-accent-ink">
                  {a.amount}
                </span>
              </div>
              <p className="mt-0.5 text-[11px] text-ink-muted">{a.detail}</p>
            </>
          );
          return a.href ? (
            <a
              key={a.title}
              href={a.href}
              target="_blank"
              rel="noopener"
              className="-mx-2 block rounded-lg px-2 py-2.5 transition-colors duration-150 first:pt-2.5 hover:bg-accent-soft/50"
            >
              {body}
            </a>
          ) : (
            <div key={a.title} className="py-2.5">
              {body}
            </div>
          );
        })}
      </div>
    </div>
  );
}
