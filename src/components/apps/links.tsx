"use client";

import { useState } from "react";
import { identity, links } from "@/lib/data";
import { FileIcon, GithubIcon, LinksIcon, MailIcon, PhoneIcon } from "@/lib/icons";

export function LinksApp() {
  const [copied, setCopied] = useState<"email" | "phone" | null>(null);

  const copy = async (what: "email" | "phone", value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(what);
      window.setTimeout(() => setCopied(null), 1200);
    } catch {}
  };

  const rows = [
    {
      icon: <GithubIcon className="h-4 w-4" />,
      label: "GitHub",
      value: `github.com/${links.github.handle}`,
      href: links.github.href,
      copyValue: null,
    },
    {
      icon: <LinksIcon className="h-4 w-4" />,
      label: "LinkedIn",
      value: `in/${links.linkedin.handle}`,
      href: links.linkedin.href,
      copyValue: null,
    },
    {
      icon: <LinksIcon className="h-4 w-4" />,
      label: "X",
      value: links.x.handle,
      href: links.x.href,
      copyValue: null,
    },
    {
      icon: <LinksIcon className="h-4 w-4" />,
      label: "Nostr",
      value: links.nostr.handle,
      href: links.nostr.href,
      copyValue: null,
    },
    {
      icon: <MailIcon className="h-4 w-4" />,
      label: "Email",
      value: identity.email,
      href: `mailto:${identity.email}`,
      copyValue: "email" as const,
    },
    {
      icon: <PhoneIcon className="h-4 w-4" />,
      label: "Phone",
      value: identity.phone,
      href: null,
      copyValue: "phone" as const,
    },
    {
      icon: <FileIcon className="h-4 w-4" />,
      label: "Resume PDF",
      value: "drive.google.com — krrish_sehgal.pdf",
      href: links.cv.href,
      copyValue: null,
    },
    {
      icon: <FileIcon className="h-4 w-4" />,
      label: "Writing",
      value: "how i cracked GSoC + SoB in second year",
      href: links.medium.href,
      copyValue: null,
    },
  ];

  return (
    <div className="p-6 sm:p-7">
      <div className="text-[11px] font-medium uppercase tracking-wider text-ink-faint">
        get in touch — fastest on email
      </div>
      <div className="mt-4 divide-y divide-[color:var(--line-soft)]">
        {rows.map((r) => (
          <div key={r.label} className="group flex items-center gap-3 py-2.5">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-line-soft text-ink-muted transition-colors duration-150 group-hover:text-accent-ink">
              {r.icon}
            </span>
            <div className="min-w-0 flex-1">
              <div className="text-[13px] font-medium text-ink">{r.label}</div>
              <div className="truncate font-mono text-[11px] text-ink-muted">{r.value}</div>
            </div>
            {r.copyValue && (
              <button
                onClick={() => copy(r.copyValue!, r.copyValue === "email" ? identity.email : identity.phone)}
                className="rounded-md border border-line-soft px-2 py-1 text-[11px] text-ink-muted transition-colors duration-150 hover:border-line hover:text-ink"
              >
                {copied === r.copyValue ? "copied" : "copy"}
              </button>
            )}
            {r.href && (
              <a
                href={r.href}
                target={r.href.startsWith("mailto") ? undefined : "_blank"}
                rel="noopener"
                className="rounded-md border border-line-soft px-2 py-1 text-[11px] text-ink-muted transition-colors duration-150 hover:border-line hover:text-ink"
              >
                open
              </a>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
