import type { ComponentType, SVGProps } from "react";
import type { ChipIcon, ExperienceIcon, SkillIcon, SocialIcon } from "@/data/portfolio";

type IconProps = SVGProps<SVGSVGElement>;
type Icon = ComponentType<IconProps>;

function Svg({ children, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false" {...props}>
      {children}
    </svg>
  );
}

/** Grafik batang untuk kotak biru di foto Tentang. */
export function ChartIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <rect x="3" y="12" width="4" height="9" rx="1" />
      <rect x="10" y="7.5" width="4" height="13.5" rx="1" />
      <rect x="17" y="3" width="4" height="18" rx="1" />
    </Svg>
  );
}

export function MailIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M3.500 4h17A2.500 2.500 0 0 1 23 6.300l-11 7L1 6.300A2.500 2.500 0 0 1 3.500 4z" />
      <path d="M1 8.600l10.200 6.500a1.500 1.500 0 0 0 1.600 0L23 8.600v8.900a2.500 2.500 0 0 1-2.500 2.500h-17A2.500 2.500 0 0 1 1 17.500z" />
    </Svg>
  );
}

export function PhoneIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M6.700 1.900 9.600 6.500c.5.800.3 1.700-.3 2.300L7.600 10.400c1.300 2.600 3.400 4.700 6 6l1.600-1.700c.6-.6 1.500-.8 2.300-.3l4.600 2.900c.8.500 1.100 1.500.7 2.300-1 2-2.700 3.200-4.800 3C9.200 21.900 2.100 14.800 1.400 6c-.2-2.100 1-3.800 3-4.800.8-.4 1.800-.1 2.300.7z" />
    </Svg>
  );
}

export function PinIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path
        fillRule="evenodd"
        d="M12 1a8.500 8.500 0 0 0-8.500 8.500c0 5.700 6 11.300 7.800 13.200a1 1 0 0 0 1.400 0c1.800-1.900 7.800-7.500 7.800-13.200A8.500 8.500 0 0 0 12 1zm0 11.700a3.200 3.200 0 1 1 0-6.400 3.200 3.200 0 0 1 0 6.400z"
      />
    </Svg>
  );
}

/** Topi wisuda: logo sekolah dan ikon chip. */
export function GraduationIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M12 3 .5 8.800 12 14.600l9.500-4.800V16h1.700V8.800z" />
      <path d="M5 13v4.300c0 1.600 3.200 3.200 7 3.200s7-1.600 7-3.200V13l-7 3.500z" />
    </Svg>
  );
}

function BookIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M11.200 5.200C8.800 3.800 5.500 3.200 1.500 3.300v15.200c4 0 7.200.6 9.700 2.200zM12.800 5.200c2.400-1.400 5.700-2 9.700-1.900v15.200c-4 0-7.200.6-9.700 2.200z" />
    </Svg>
  );
}

function CalculatorIcon(props: IconProps) {
  return (
    <Svg viewBox="0 0 36 42" {...props}>
      <rect width="36" height="42" rx="5" fill="#1b4b91" />
      <rect x="5.500" y="5.500" width="25" height="7.500" rx="1.500" fill="#fff" />
      <g fill="#fff">
        <rect x="5.500" y="17" width="6.500" height="5" rx="1.300" />
        <rect x="14.750" y="17" width="6.500" height="5" rx="1.300" />
        <rect x="24" y="17" width="6.500" height="5" rx="1.300" />
        <rect x="5.500" y="24.500" width="6.500" height="5" rx="1.300" />
        <rect x="14.750" y="24.500" width="6.500" height="5" rx="1.300" />
        <rect x="24" y="24.500" width="6.500" height="12.500" rx="1.300" fill="#fff" />
        <rect x="5.500" y="32" width="6.500" height="5" rx="1.300" />
        <rect x="14.750" y="32" width="6.500" height="5" rx="1.300" />
      </g>
    </Svg>
  );
}

function SpreadsheetIcon(props: IconProps) {
  return (
    <Svg viewBox="0 0 42 42" {...props}>
      <rect
        x="19"
        y="5"
        width="21.500"
        height="32"
        rx="2"
        fill="#fff"
        stroke="#1d7a45"
        strokeWidth="1.800"
      />
      <path
        d="M26 11h11M26 16.300h11M26 21.600h11M26 26.900h11M26 32h11"
        stroke="#1d7a45"
        strokeWidth="2.800"
        strokeDasharray="4.800 1.400"
      />
      <path d="M1 5.500 24 0v42L1 36.500z" fill="#176b3a" />
      <path d="m8 14 8.500 14M16.500 14 8 28" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
    </Svg>
  );
}

function DocumentIcon(props: IconProps) {
  return (
    <Svg viewBox="0 0 34 42" {...props}>
      <path d="M4 0h18l12 12v26a4 4 0 0 1-4 4H4a4 4 0 0 1-4-4V4a4 4 0 0 1 4-4z" fill="#2f62b5" />
      <path d="M22 0l12 12H25a3 3 0 0 1-3-3z" fill="#8fb0e3" />
      <path
        d="M9 19h16M9 24.500h16M9 30h10"
        stroke="#fff"
        strokeWidth="2.400"
        strokeLinecap="round"
      />
    </Svg>
  );
}

function MonitorIcon(props: IconProps) {
  return (
    <Svg viewBox="0 0 48 42" {...props}>
      <path d="M20 32h8l1.500 7h-11z" fill="#19407d" />
      <rect x="13" y="38" width="22" height="3.500" rx="1.750" fill="#19407d" />
      <rect
        x="2"
        y="2"
        width="44"
        height="30"
        rx="3"
        fill="#fff"
        stroke="#19407d"
        strokeWidth="4"
      />
    </Svg>
  );
}

function SchoolIcon(props: IconProps) {
  return (
    <Svg viewBox="0 0 40 40" {...props}>
      <path d="M19 1h1.600l6 2.500-6 2.600V9L30 16.500h-20L19 9z" />
      <path d="M3.500 18h33l2.500 5H1zM3 24.500h34V38H3z" />
      <path d="M11 17h18v21H11z" />
      <circle cx="20" cy="17.500" r="2.700" fill="#fff" />
      <path
        d="M17 38v-9a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v9zM6 28h3.500v4H6zM30.500 28H34v4h-3.500zM12.300 28h2.700v4h-2.700zM25 28h2.700v4H25z"
        fill="#fff"
      />
    </Svg>
  );
}

function BriefcaseIcon(props: IconProps) {
  return (
    <Svg viewBox="0 0 40 40" {...props}>
      <path
        fillRule="evenodd"
        d="M12 10V7.500A3.500 3.500 0 0 1 15.500 4h9A3.500 3.500 0 0 1 28 7.500V10h6a3 3 0 0 1 3 3v7.500l-13 3V22h-8v1.500l-13-3V13a3 3 0 0 1 3-3zm3 0h10V7.500a.5.500 0 0 0-.5-.5h-9a.5.500 0 0 0-.5.500z"
      />
      <path d="m3 23.200 13 3V28h8v-1.800l13-3V33a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3z" />
    </Svg>
  );
}

function TrophyIcon(props: IconProps) {
  return (
    <Svg viewBox="0 0 40 40" {...props}>
      <path
        fillRule="evenodd"
        d="M10 4h20v3h7v4c0 6-3.500 10-9 10.800-1.500 2.400-3.700 4-6 4.700V32h4a3 3 0 0 1 3 3v1.500H11V35a3 3 0 0 1 3-3h4v-5.500c-2.300-.7-4.500-2.300-6-4.700C6.500 21 3 17 3 11V7h7zm0 6H6v1c0 3.500 1.600 6.100 4.600 7.300C10.200 16.700 10 15 10 13zm20 0v3c0 2-.2 3.700-.6 5.300 3-1.200 4.600-3.800 4.600-7.300v-1z"
      />
    </Svg>
  );
}

function WhatsAppIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path
        d="M3 21l1.300-4.700A9 9 0 1 1 7.800 19.800z"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path d="M9.200 7.200c-.3-.6-.9-.6-1.400-.1-1 1-1.100 2.400-.2 4.100 1.300 2.400 3.200 4.300 5.700 5.300 1.600.6 2.900.3 3.600-.9.300-.6.200-1.100-.3-1.400l-1.800-1c-.4-.2-.8-.1-1.100.3l-.6.8c-1.500-.6-2.700-1.700-3.400-3.200l.6-.7c.3-.3.300-.7.200-1.100z" />
    </Svg>
  );
}

function InstagramIcon(props: IconProps) {
  return (
    <Svg fill="none" stroke="currentColor" strokeWidth="2.200" {...props}>
      <rect x="2.500" y="2.500" width="19" height="19" rx="5.500" />
      <circle cx="12" cy="12" r="4.300" />
      <circle cx="17.300" cy="6.700" r=".6" fill="currentColor" strokeWidth="1.200" />
    </Svg>
  );
}

function YouTubeIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path
        fillRule="evenodd"
        d="M5 4h14a4 4 0 0 1 4 4v8a4 4 0 0 1-4 4H5a4 4 0 0 1-4-4V8a4 4 0 0 1 4-4zm4.700 4.300v7.400L16 12z"
      />
    </Svg>
  );
}

function GitHubIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M12 .3a12 12 0 0 0-3.800 23.400c.6.100.8-.3.800-.6v-2c-3.300.7-4-1.600-4-1.600-.6-1.400-1.400-1.800-1.400-1.800-1-.7.1-.7.1-.7 1.200 0 1.900 1.200 1.900 1.200 1 1.800 2.800 1.300 3.500 1 0-.8.400-1.300.7-1.600-2.700-.3-5.500-1.300-5.500-6 0-1.200.5-2.300 1.300-3.100-.2-.4-.6-1.600 0-3.200 0 0 1-.3 3.400 1.200a11.500 11.500 0 0 1 6 0c2.300-1.500 3.300-1.200 3.300-1.200.7 1.600.2 2.800.1 3.200.8.800 1.300 1.900 1.300 3.200 0 4.600-2.800 5.600-5.500 5.900.5.400.9 1 .9 2.200v3.300c0 .3.100.7.800.6A12 12 0 0 0 12 .3" />
    </Svg>
  );
}

export const chipIcons: Record<ChipIcon, Icon> = {
  school: GraduationIcon,
  class: BookIcon,
  location: PinIcon,
};

export const skillIcons: Record<SkillIcon, Icon> = {
  calculator: CalculatorIcon,
  spreadsheet: SpreadsheetIcon,
  document: DocumentIcon,
  monitor: MonitorIcon,
};

export const experienceIcons: Record<ExperienceIcon, Icon> = {
  school: SchoolIcon,
  briefcase: BriefcaseIcon,
  trophy: TrophyIcon,
};

export const socialIcons: Record<SocialIcon, Icon> = {
  whatsapp: WhatsAppIcon,
  instagram: InstagramIcon,
  youtube: YouTubeIcon,
  github: GitHubIcon,
  email: MailIcon,
};
