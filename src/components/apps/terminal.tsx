"use client";

import { useEffect, useRef, useState } from "react";
import { useTheme } from "next-themes";
import { runCommand, BANNER, type OutLine } from "@/lib/commands";
import { useWindowManager } from "@/components/window-manager";

let uid = 0;

export function TerminalApp() {
  const { openApp } = useWindowManager();
  const { setTheme } = useTheme();
  const [lines, setLines] = useState<OutLine[]>(() =>
    BANNER.map((l) => ({ ...l, id: ++uid })),
  );
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [histIdx, setHistIdx] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [lines]);

  const submit = () => {
    const raw = input;
    setInput("");
    if (!raw.trim()) {
      setLines((ls) => [...ls, { id: ++uid, kind: "in", text: "" }]);
      return;
    }
    setHistory((h) => [raw, ...h]);
    setHistIdx(-1);
    const echo: OutLine = { id: ++uid, kind: "in", text: raw };
    const result = runCommand(raw, {
      openApp,
      setTheme: (t) => setTheme(t),
      clear: () => setLines([]),
      mailto: () => {
        window.location.href =
          "mailto:krrishsehgal03@gmail.com?subject=Let%27s%20build%20something";
      },
    });
    if (result.clear) {
      setLines([]);
      return;
    }
    setLines((ls) => [...ls, echo, ...result.lines]);
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      submit();
      return;
    }
    if (e.key === "ArrowUp") {
      e.preventDefault();
      if (history.length === 0) return;
      const next = Math.min(histIdx + 1, history.length - 1);
      setHistIdx(next);
      setInput(history[next]);
    }
    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (histIdx <= 0) {
        setHistIdx(-1);
        setInput("");
        return;
      }
      const next = histIdx - 1;
      setHistIdx(next);
      setInput(history[next]);
    }
    if (e.key === "l" && (e.ctrlKey || e.metaKey)) {
      e.preventDefault();
      setLines([]);
    }
  };

  return (
    <div
      className="os-scroll h-full overflow-y-auto bg-term-bg px-4 py-3 font-mono text-[12.5px] leading-[1.55] text-term-ink"
      ref={scrollRef}
      onClick={() => inputRef.current?.focus()}
    >
      {lines.map((line) => (
        <div key={line.id} className="whitespace-pre-wrap break-words">
          {line.kind === "in" ? (
            <span>
              <span className="text-term-green">krrish@delhi</span>
              <span className="text-term-muted"> ~ % </span>
              <span>{line.text}</span>
            </span>
          ) : line.kind === "err" ? (
            <span className="text-[#ff6b6b]">{line.text}</span>
          ) : line.kind === "ok" ? (
            <span className="text-term-green">{line.text}</span>
          ) : line.kind === "accent" ? (
            <span className="text-accent">{line.text}</span>
          ) : line.kind === "muted" ? (
            <span className="text-term-muted">{line.text}</span>
          ) : (
            <span>{line.text}</span>
          )}
        </div>
      ))}
      <div className="flex items-baseline">
        <span className="shrink-0">
          <span className="text-term-green">krrish@delhi</span>
          <span className="text-term-muted"> ~ % </span>
        </span>
        <input
          ref={inputRef}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={onKeyDown}
          autoFocus
          spellCheck={false}
          autoCapitalize="off"
          autoComplete="off"
          aria-label="Terminal input"
          className="w-full min-w-0 flex-1 border-none bg-transparent font-mono text-[12.5px] text-term-ink caret-[var(--accent)] outline-none"
        />
      </div>
    </div>
  );
}
