import type { IconKey } from "@/lib/icons";

export type AppId =
  | "about"
  | "terminal"
  | "projects"
  | "experience"
  | "wallet"
  | "links"
  | "settings";

export type AppDef = {
  id: AppId;
  name: string;
  windowTitle: string;
  icon: IconKey;
  width: number;
  height: number;
  minWidth: number;
  minHeight: number;
  /** content handles its own chrome (e.g. terminal is edge-to-edge) */
  bare?: boolean;
};

export const apps: AppDef[] = [
  {
    id: "about",
    name: "About",
    windowTitle: "About Krrish",
    icon: "about",
    width: 520,
    height: 390,
    minWidth: 420,
    minHeight: 340,
  },
  {
    id: "terminal",
    name: "Terminal",
    windowTitle: "Terminal",
    icon: "terminal",
    width: 660,
    height: 430,
    minWidth: 420,
    minHeight: 260,
    bare: true,
  },
  {
    id: "projects",
    name: "Projects",
    windowTitle: "Projects",
    icon: "projects",
    width: 660,
    height: 500,
    minWidth: 460,
    minHeight: 360,
  },
  {
    id: "experience",
    name: "Experience",
    windowTitle: "experience",
    icon: "experience",
    width: 640,
    height: 450,
    minWidth: 460,
    minHeight: 340,
  },
  {
    id: "wallet",
    name: "Achievements",
    windowTitle: "Achievements",
    icon: "wallet",
    width: 560,
    height: 480,
    minWidth: 420,
    minHeight: 340,
  },
  {
    id: "links",
    name: "Contact",
    windowTitle: "Get in touch",
    icon: "links",
    width: 540,
    height: 460,
    minWidth: 400,
    minHeight: 340,
  },
  {
    id: "settings",
    name: "Settings",
    windowTitle: "KrrishOS Settings",
    icon: "settings",
    width: 480,
    height: 420,
    minWidth: 380,
    minHeight: 320,
  },
];

export const appById = new Map<AppId, AppDef>(apps.map((a) => [a.id, a]));
