import { achievements, experience, identity, links, programs, projects, skillGroups } from "@/lib/data";
import type { AppId } from "@/lib/apps";

export type LineKind = "in" | "out" | "err" | "ok" | "accent" | "muted" | "blank";

export type OutLine = { id: number; kind: LineKind; text: string };

export type TermApi = {
  openApp: (appId: AppId) => void;
  setTheme: (theme: "dark" | "light") => void;
  clear: () => void;
  mailto: () => void;
};

let lineId = 0;
const L = (kind: LineKind, text: string): OutLine => ({ id: ++lineId, kind, text });

const HELP_LINES: OutLine[] = [
  L("out", "commands:"),
  L("out", "  whoami          who is this guy"),
  L("out", "  krrishfetch     system info, ₿ edition"),
  L("out", "  ls              list files"),
  L("out", "  cat <file>      read a file (try resume.txt)"),
  L("out", "  projects        shipped things"),
  L("out", "  experience      where i've been"),
  L("out", "  skills          what i write in"),
  L("out", "  contact         reach me"),
  L("out", "  open <app>      launch an app (about, projects, wallet, links…)"),
  L("out", "  theme <dark|light>"),
  L("out", "  sudo hire krrish"),
  L("out", "  clear           wipe the scrollback"),
];

const KFETCH_ART = [
  "██╗  ██╗███████╗",
  "██║ ██╔╝██╔════╝",
  "█████╔╝ ███████╗",
  "██╔═██╗ ╚════██║",
  "██║  ██╗███████║",
  "╚═╝  ╚═╝╚══════╝",
];

const KFETCH_FACTS = [
  "krrish@delhi",
  "──────────────────────",
  "OS:      KrrishOS 26.1 (Elip)",
  "Host:    New Delhi, India",
  "Kernel:  agents-6.1.0-llm",
  "Uptime:  shipping since 2023",
  "Shell:   zsh (obviously)",
  "Editor:  Claude Code",
  "Stack:   Go · TypeScript · Python",
  "Status:  open to interesting problems",
];

export function runCommand(raw: string, api: TermApi): { lines: OutLine[]; clear: boolean } {
  const input = raw.trim();
  if (!input) return { lines: [], clear: false };
  const [cmd, ...args] = input.split(/\s+/);
  const rest = input.slice(cmd.length).trim();

  switch (cmd.toLowerCase()) {
    case "help":
      return { lines: HELP_LINES, clear: false };

    case "whoami":
      return {
        lines: [
          L("accent", identity.name),
          L("out", identity.role),
          L("out", identity.tagline),
          L("muted", `${identity.location} · ${identity.education.school} CSE '27`),
        ],
        clear: false,
      };

    case "krrishfetch":
    case "neofetch": {
      const rows = Math.max(KFETCH_ART.length, KFETCH_FACTS.length);
      const lines: OutLine[] = [];
      for (let i = 0; i < rows; i++) {
        const art = (KFETCH_ART[i] ?? "").padEnd(18);
        lines.push(L(i === 0 ? "accent" : i === 1 ? "out" : "out", art + (KFETCH_FACTS[i] ?? "")));
      }
      return { lines, clear: false };
    }

    case "ls":
      return {
        lines: [
          L("out", "resume.txt   resume.pdf   dots/   ties/   secrets/   bitcoin-tools/"),
          L("muted", "hint: cat resume.txt"),
        ],
        clear: false,
      };

    case "cat": {
      const file = args[0] ?? "";
      if (!file) return { lines: [L("err", "usage: cat <file>")], clear: false };
      if (file === "resume.txt") {
        return { lines: resumeText(), clear: false };
      }
      if (file === "resume.pdf") {
        return {
          lines: [
            L("err", "%PDF-1.7 binary garbage …"),
            L("out", "just open it: "),
            L("ok", "  → " + links.cv.href),
          ],
          clear: false,
        };
      }
      if (file === "secrets") {
        return { lines: [L("err", "cat: secrets: permission denied (nice try)")], clear: false };
      }
      return { lines: [L("err", `cat: ${file}: no such file`)], clear: false };
    }

    case "projects":
      return {
        lines: projects.map((p) =>
          L("out", `${p.name.padEnd(28)} ${p.tagline}${p.status === "active" ? "  ● active" : ""}`),
        ),
        clear: false,
      };

    case "experience":
    case "exp":
      return {
        lines: experience.flatMap((e) => [
          L("accent", `${e.org} — ${e.role} (${e.period})`),
          L("out", `  ${e.summary}`),
          L("ok", `  ${e.metrics.join("  ·  ")}`),
          L("blank", ""),
        ]),
        clear: false,
      };

    case "skills":
      return {
        lines: skillGroups.map((g) => L("out", `${g.group + ":".padEnd(3)} ${g.items.join(", ")}`)),
        clear: false,
      };

    case "contact":
      return {
        lines: [
          L("out", `email     ${identity.email}`),
          L("out", `phone     ${identity.phone}`),
          L("out", `github    ${links.github.href}`),
          L("out", `linkedin  ${links.linkedin.href}`),
          L("out", `x         ${links.x.href}`),
          L("out", `nostr     ${links.nostr.handle}`),
          L("muted", "or run: open links"),
        ],
        clear: false,
      };

    case "education":
      return {
        lines: [
          L("out", `${identity.education.school}`),
          L("out", `${identity.education.degree}, CGPA ${identity.education.cgpa}`),
          L("out", identity.education.period),
        ],
        clear: false,
      };

    case "open": {
      const target = (args[0] ?? "").toLowerCase();
      const valid: Record<string, AppId> = {
        about: "about",
        whoami: "about",
        terminal: "terminal",
        projects: "projects",
        dots: "projects",
        ties: "projects",
        experience: "experience",
        exp: "experience",
        wallet: "wallet",
        achievements: "wallet",
        sats: "wallet",
        links: "links",
        contact: "links",
        settings: "settings",
      };
      const appId = valid[target];
      if (!appId) {
        return {
          lines: [L("err", `open: unknown app '${target}' — try: about, projects, experience, achievements, contact, settings`)],
          clear: false,
        };
      }
      api.openApp(appId);
      return { lines: [L("ok", `launching ${target}…`)], clear: false };
    }

    case "theme": {
      const t = args[0]?.toLowerCase();
      if (t === "dark" || t === "light") {
        api.setTheme(t);
        return { lines: [L("ok", `theme set to ${t}`)], clear: false };
      }
      return { lines: [L("err", "usage: theme <dark|light>")], clear: false };
    }

    case "sudo": {
      if (rest.replace("sudo ", "") === "hire krrish" || rest === "hire krrish" || args.join(" ") === "hire krrish") {
        api.mailto();
        return {
          lines: [
            L("ok", "access granted."),
            L("out", "drafting an email to krrishsehgal03@gmail.com …"),
            L("muted", "he replies fast. especially to interesting problems."),
          ],
          clear: false,
        };
      }
      return { lines: [L("err", "krrish is not in the sudoers file. this incident will be reported.")], clear: false };
    }

    case "bitcoin":
    case "btc":
      return {
        lines: [
          L("accent", "₿"),
          L("out", "runes, ordinals, psbt, bc-ur — ask me about any of them."),
          L("muted", "price: not my department, i just build the wallets."),
        ],
        clear: false,
      };

    case "hire":
      api.mailto();
      return { lines: [L("ok", "opening mail client — krrishsehgal03@gmail.com")], clear: false };

    case "clear":
      return { lines: [], clear: true };

    case "date":
      return { lines: [L("out", new Date().toString())], clear: false };

    case "echo":
      return { lines: [L("out", rest)], clear: false };

    case "history":
      return { lines: [L("muted", "history is what you make of it. try `whoami`")], clear: false };

    default:
      return {
        lines: [
          L("err", `command not found: ${cmd}`),
          L("muted", "type `help` to see what this shell can do"),
        ],
        clear: false,
      };
  }
}

function resumeText(): OutLine[] {
  const out: OutLine[] = [
    L("accent", `${identity.name} — ${identity.role}`),
    L("muted", `${identity.location} · ${identity.phone} · ${identity.email}`),
    L("blank", ""),
    L("ok", "EXPERIENCE"),
  ];
  for (const e of experience) {
    out.push(L("out", `${e.org} · ${e.role} (${e.period})`));
    out.push(L("out", `  ${e.summary}`));
    out.push(L("ok", `  ${e.metrics.join(" · ")}`));
  }
  out.push(L("blank", ""), L("ok", "PROJECTS"));
  for (const p of projects) out.push(L("out", `${p.name} — ${p.tagline}`));
  out.push(L("blank", ""), L("ok", "EDUCATION"));
  out.push(L("out", `JIIT Noida, ${identity.education.degree}, CGPA ${identity.education.cgpa} (${identity.education.period})`));
  out.push(L("blank", ""), L("ok", "PROGRAMS & WINS"));
  for (const p of programs) out.push(L("out", `${p.name} (${p.org}, ${p.year}) — ${p.detail}`));
  for (const a of achievements) out.push(L("out", `${a.title} — ${a.amount} — ${a.detail}`));
  return out;
}

export const BANNER: OutLine[] = [
  L("accent", "KrrishOS terminal"),
  L("muted", "type `help` to look around. `krrishfetch` is a good start."),
];
