import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

const base = (props: IconProps) => ({
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  ...props,
});

export function TerminalIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <rect x="3" y="4.5" width="18" height="15" rx="2.5" />
      <path d="M7 9.5l3 2.5-3 2.5" />
      <path d="M12.5 15h4.5" />
    </svg>
  );
}

export function AboutIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <circle cx="12" cy="8.5" r="3.5" />
      <path d="M5 20c1.2-3.4 3.8-5 7-5s5.8 1.6 7 5" />
    </svg>
  );
}

export function ProjectsIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M3.5 7.5c0-1.1.9-2 2-2h4l2 2.5h7c1.1 0 2 .9 2 2v7c0 1.1-.9 2-2 2h-13c-1.1 0-2-.9-2-2v-9.5z" />
      <path d="M3.5 11h17" />
    </svg>
  );
}

export function ExperienceIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <rect x="3.5" y="8" width="17" height="12" rx="2.5" />
      <path d="M9 8V6.5C9 5.7 9.7 5 10.5 5h3c.8 0 1.5.7 1.5 1.5V8" />
      <path d="M3.5 12.5h17" />
    </svg>
  );
}

export function WalletIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M4 7.5C4 6.1 5.1 5 6.5 5h11C18.9 5 20 6.1 20 7.5v9c0 1.4-1.1 2.5-2.5 2.5h-11C5.1 19 4 17.9 4 16.5v-9z" />
      <path d="M15 12h5" />
      <circle cx="15.5" cy="12" r="0.9" fill="currentColor" stroke="none" />
      <path d="M8.2 9.6l1.3-1.8 1.2 1.8" />
    </svg>
  );
}

export function LinksIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1.7 1.7" />
      <path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1.7-1.7" />
    </svg>
  );
}

export function SettingsIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <circle cx="12" cy="12" r="2.6" />
      <path d="M12 3.5l1.2 2.2 2.5-.3 1 2.3 2.3 1-.3 2.5 1.8 1.8-1.8 1.8.3 2.5-2.3 1-1 2.3-2.5-.3L12 20.5l-1.2-2.2-2.5.3-1-2.3-2.3-1 .3-2.5L3.5 11l1.8-1.8-.3-2.5 2.3-1 1-2.3 2.5.3L12 3.5z" />
    </svg>
  );
}

export function SunIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 3v1.5M12 19.5V21M3 12h1.5M19.5 12H21M5.6 5.6l1 1M17.4 17.4l1 1M18.4 5.6l-1 1M6.6 17.4l-1 1" />
    </svg>
  );
}

export function MoonIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z" />
    </svg>
  );
}

export function GithubIcon(props: IconProps) {
  return (
    <svg width={24} height={24} viewBox="0 0 24 24" fill="currentColor" stroke="none" {...props}>
      <path d="M12 2.5A9.5 9.5 0 0 0 2.5 12c0 4.2 2.7 7.8 6.5 9 .5.1.7-.2.7-.5v-1.7c-2.7.6-3.3-1.2-3.3-1.2-.4-1.1-1-1.4-1-1.4-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.3 1.1 2.9.8.1-.6.3-1.1.6-1.3-2.1-.2-4.4-1.1-4.4-4.7 0-1 .4-1.9 1-2.6-.1-.2-.5-1.3.1-2.6 0 0 .8-.3 2.6 1a9 9 0 0 1 4.8 0c1.8-1.3 2.6-1 2.6-1 .6 1.3.2 2.4.1 2.6.6.7 1 1.6 1 2.6 0 3.6-2.3 4.5-4.4 4.7.4.3.7.9.7 1.9v2.8c0 .3.2.6.7.5a9.5 9.5 0 0 0 6.5-9A9.5 9.5 0 0 0 12 2.5z" />
    </svg>
  );
}

export function MailIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <rect x="3.5" y="5.5" width="17" height="13" rx="2.5" />
      <path d="M4.5 7.5l7.5 5.5 7.5-5.5" />
    </svg>
  );
}

export function PhoneIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M6.8 4h2.4l1.2 3.5-1.7 1.3a11 11 0 0 0 5 5l1.3-1.7L18.5 13v2.4c0 1.1-.9 2-2 2A13.4 13.4 0 0 1 4.8 6c0-1.1.9-2 2-2z" />
    </svg>
  );
}

export function FileIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M6.5 3.5h7L18 8v11.5c0 .6-.4 1-1 1H7c-.6 0-1-.4-1-1v-15c0-.6.4-1 1-1z" />
      <path d="M13 3.5V8h4.5" />
    </svg>
  );
}

export function KrrishLogo(props: IconProps) {
  return (
    <svg width={24} height={24} viewBox="0 0 24 24" fill="none" {...props}>
      <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" fill="var(--accent)" />
      <path
        d="M9 7v10M9 12l5.5-5M9.8 12.4l4.7 4.6"
        stroke="#16120a"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export const iconMap = {
  terminal: TerminalIcon,
  about: AboutIcon,
  projects: ProjectsIcon,
  experience: ExperienceIcon,
  wallet: WalletIcon,
  links: LinksIcon,
  settings: SettingsIcon,
  github: GithubIcon,
  mail: MailIcon,
} as const;

export type IconKey = keyof typeof iconMap;
