"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { appById, type AppId } from "@/lib/apps";
import { useMediaQuery } from "@/lib/use-media-query";
import {
  WindowManagerProvider,
  useWindowManager,
} from "@/components/window-manager";
import { Window } from "@/components/window";
import { MenuBar } from "@/components/menu-bar";
import { Dock } from "@/components/dock";
import { BootScreen } from "@/components/boot";
import { DesktopIcons } from "@/components/desktop-icons";
import { AboutApp } from "@/components/apps/about";
import { TerminalApp } from "@/components/apps/terminal";
import { ProjectsApp } from "@/components/apps/projects";
import { ExperienceApp } from "@/components/apps/experience";
import { WalletApp } from "@/components/apps/wallet";
import { LinksApp } from "@/components/apps/links";
import { SettingsApp } from "@/components/apps/settings";

export function Desktop() {
  return (
    <WindowManagerProvider>
      <DesktopShell />
    </WindowManagerProvider>
  );
}

function DesktopShell() {
  const { windows, activeKey, openApp } = useWindowManager();
  const boundsRef = useRef<HTMLDivElement>(null);
  const mobile = useMediaQuery("(max-width: 767px)");
  const [booting, setBooting] = useState(true);

  useEffect(() => {
    if (!booting) openApp("about");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [booting]);

  useEffect(() => {
    const replay = () => setBooting(true);
    window.addEventListener("krrishos-replay-boot", replay);
    return () => window.removeEventListener("krrishos-replay-boot", replay);
  }, []);

  const activeApp = activeKey
    ? appById.get(windows.find((w) => w.key === activeKey)?.appId ?? "about")
    : undefined;

  return (
    <div className="relative h-dvh w-full overflow-hidden">
      <Wallpaper />

      <h1 className="sr-only">
        Krrish Sehgal — Software Engineer (AI). Founding engineer at ElipAI (YC W25),
        Google Summer of Code and Summer of Bitcoin contributor.
      </h1>

      <MenuBar onReplayBoot={() => setBooting(true)} activeAppName={activeApp?.name} />

      <DesktopIcons mobile={mobile} />

      {/* window layer */}
      <div ref={boundsRef} className="absolute inset-0">
        <AnimatePresence>
          {windows.map((win) => {
            const app = appById.get(win.appId);
            if (!app) return null;
            return (
              <Window key={win.key} win={win} app={app} mobile={mobile} boundsRef={boundsRef}>
                {renderApp(win.appId)}
              </Window>
            );
          })}
        </AnimatePresence>
      </div>

      <Dock mobile={mobile} />

      <AnimatePresence>
        {booting && <BootScreen key="boot" onDone={() => setBooting(false)} />}
      </AnimatePresence>
    </div>
  );
}

function renderApp(appId: AppId) {
  switch (appId) {
    case "about":
      return <AboutApp />;
    case "terminal":
      return <TerminalApp />;
    case "projects":
      return <ProjectsApp />;
    case "experience":
      return <ExperienceApp />;
    case "wallet":
      return <WalletApp />;
    case "links":
      return <LinksApp />;
    case "settings":
      return <SettingsApp />;
  }
}

function Wallpaper() {
  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden>
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(170deg, var(--desktop-a) 0%, var(--desktop-b) 100%)",
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(52% 38% at 50% -8%, var(--desktop-glow) 0%, transparent 100%)",
        }}
      />
      <div
        className="absolute -left-32 top-1/5 h-[36rem] w-[36rem] rounded-full blur-[100px]"
        style={{ background: "var(--blob-a)" }}
      />
      <div
        className="absolute -right-36 top-4 h-[30rem] w-[30rem] rounded-full blur-[90px]"
        style={{ background: "var(--blob-b)" }}
      />
      <div
        className="absolute bottom-[-12rem] left-1/4 h-[32rem] w-[32rem] rounded-full blur-[100px]"
        style={{ background: "var(--blob-c)" }}
      />
    </div>
  );
}
