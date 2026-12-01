"use client";

import { identity, links } from "@/lib/data";
import { GithubIcon, KrrishLogo, MailIcon } from "@/lib/icons";
import { useWindowManager } from "@/components/window-manager";

export function AboutApp() {
  const { openApp } = useWindowManager();
  return (
    <div className="p-7">
      <KrrishLogo className="h-16 w-16 rounded-2xl" />
      <div className="mt-4 text-xl font-semibold tracking-tight text-ink">
        Hi, I&apos;m Krrish
      </div>
      <div className="mt-0.5 text-[15px] text-accent-ink">{identity.role}</div>
      <div className="mt-0.5 text-xs text-ink-muted">
        {identity.location} · {identity.education.school} {identity.education.degree} {"'"}
        27
      </div>

      <p className="mt-4 max-w-[46ch] text-sm leading-relaxed text-ink-muted">
        I build conversational AI that helps people find jobs — used by 10k+
        people. Bitcoin open source on the side.
      </p>

      <div className="mt-5 flex gap-1.5">
        <a
          href={links.github.href}
          target="_blank"
          rel="noopener"
          aria-label="GitHub"
          className="flex h-8 w-8 items-center justify-center rounded-lg border border-line-soft text-ink-muted transition-colors duration-150 hover:border-line hover:text-ink"
        >
          <GithubIcon className="h-4 w-4" />
        </a>
        <a
          href={`mailto:${identity.email}`}
          aria-label="Email"
          className="flex h-8 w-8 items-center justify-center rounded-lg border border-line-soft text-ink-muted transition-colors duration-150 hover:border-line hover:text-ink"
        >
          <MailIcon className="h-4 w-4" />
        </a>
        <button
          onClick={() => openApp("terminal")}
          className="rounded-lg border border-line-soft px-2.5 text-xs font-medium text-ink-muted transition-colors duration-150 hover:border-line hover:text-ink"
        >
          open terminal
        </button>
      </div>
    </div>
  );
}
