/** Illustrated placeholder portraits. No real family photos or personal likeness. */

export type PortraitId = "amma" | "thatha" | "nani-nana";

interface FamilyPortraitProps {
  portrait: PortraitId;
  wash: string;
  large?: boolean;
  pulse?: boolean;
}

export function FamilyPortrait({ portrait, wash, large, pulse }: FamilyPortraitProps) {
  return (
    <span
      className={`relative flex w-full shrink-0 items-end justify-center overflow-hidden ${
        large ? "h-72 sm:h-80" : "h-60 sm:h-64"
      }`}
      style={{ background: wash }}
      aria-hidden="true"
    >
      {pulse ? (
        <span className="record-pulse pointer-events-none absolute inset-3 rounded-[1.25rem] border-[3px] border-stop/70" />
      ) : null}
      <svg
        viewBox="0 0 320 280"
        className="h-full w-full"
        role="presentation"
        focusable="false"
      >
        {portrait === "amma" ? <AmmaPortrait /> : null}
        {portrait === "thatha" ? <ThathaPortrait /> : null}
        {portrait === "nani-nana" ? <NaniNanaPortrait /> : null}
      </svg>
    </span>
  );
}

function AmmaPortrait() {
  return (
    <g>
      <ellipse cx="160" cy="268" rx="118" ry="28" fill="#C9A27A" opacity="0.35" />
      <path d="M78 268c8-62 28-92 82-92s74 30 82 92" fill="#8B3A3A" />
      <path d="M92 268c10-48 26-70 68-70s58 22 68 70" fill="#A34A42" />
      <path d="M118 198c8 18 22 28 42 28s34-10 42-28" fill="#C9846A" />
      <ellipse cx="160" cy="128" rx="52" ry="60" fill="#C9846A" />
      <path d="M108 128c4-52 28-78 52-78s48 26 52 78c-10-28-28-42-52-42s-42 14-52 42z" fill="#3A2A24" />
      <path d="M118 86c10-28 24-40 42-40 8 18-6 28-18 34-10-8-18-4-24 6z" fill="#5A463C" />
      <ellipse cx="160" cy="78" rx="16" ry="12" fill="#2C211C" />
      <circle cx="142" cy="128" r="4.2" fill="#2A211C" />
      <circle cx="178" cy="128" r="4.2" fill="#2A211C" />
      <path d="M148 154c8 8 16 8 24 0" fill="none" stroke="#8A4E3A" strokeWidth="3" strokeLinecap="round" />
      <circle cx="160" cy="142" r="2.4" fill="#8B3A3A" />
      <path d="M96 176c18-8 36-6 48 8" fill="none" stroke="#E8C9A0" strokeWidth="7" strokeLinecap="round" />
      <path d="M176 184c14-12 34-14 50-4" fill="none" stroke="#E8C9A0" strokeWidth="7" strokeLinecap="round" />
    </g>
  );
}

function ThathaPortrait() {
  return (
    <g>
      <ellipse cx="160" cy="268" rx="118" ry="28" fill="#8A9A78" opacity="0.35" />
      <path d="M74 268c10-64 30-94 86-94s76 30 86 94" fill="#3E5348" />
      <path d="M118 176h84l10 28H108z" fill="#E8E0D2" />
      <path d="M148 176l12 22 12-22" fill="#C9B89A" />
      <ellipse cx="160" cy="124" rx="50" ry="58" fill="#C4926E" />
      <path d="M112 118c6-46 26-70 48-70s42 24 48 70c-8-22-24-34-48-34s-40 12-48 34z" fill="#D8D2C8" />
      <path d="M118 96c8-8 18-6 24 2" fill="none" stroke="#B7B0A6" strokeWidth="4" />
      <path d="M178 98c8-8 18-6 24 2" fill="none" stroke="#B7B0A6" strokeWidth="4" />
      <rect x="124" y="118" width="30" height="20" rx="8" fill="none" stroke="#3A342C" strokeWidth="3" />
      <rect x="166" y="118" width="30" height="20" rx="8" fill="none" stroke="#3A342C" strokeWidth="3" />
      <path d="M154 128h12" stroke="#3A342C" strokeWidth="3" />
      <circle cx="139" cy="128" r="3.4" fill="#2A211C" />
      <circle cx="181" cy="128" r="3.4" fill="#2A211C" />
      <path d="M146 156c10 7 18 7 28 0" fill="none" stroke="#8A5640" strokeWidth="3" strokeLinecap="round" />
    </g>
  );
}

function NaniNanaPortrait() {
  return (
    <g>
      <ellipse cx="160" cy="268" rx="128" ry="28" fill="#B08978" opacity="0.32" />
      <g transform="translate(-18 8)">
        <path d="M62 260c8-54 24-80 70-80s62 26 70 80" fill="#6B4A62" />
        <ellipse cx="132" cy="128" rx="42" ry="50" fill="#C9846A" />
        <path d="M92 126c4-42 22-62 40-62s36 20 40 62c-8-22-22-32-40-32s-32 10-40 32z" fill="#4A3830" />
        <ellipse cx="132" cy="86" rx="13" ry="10" fill="#3A2A24" />
        <circle cx="118" cy="128" r="3.4" fill="#2A211C" />
        <circle cx="146" cy="128" r="3.4" fill="#2A211C" />
        <path d="M122 148c6 6 14 6 20 0" fill="none" stroke="#8A4E3A" strokeWidth="2.6" strokeLinecap="round" />
      </g>
      <g transform="translate(28 4)">
        <path d="M118 264c8-56 24-82 72-82s64 26 72 82" fill="#3F4E5A" />
        <path d="M150 178h68l8 24h-84z" fill="#E4DCCE" />
        <ellipse cx="184" cy="126" rx="42" ry="50" fill="#C4926E" />
        <path d="M144 122c5-40 22-60 40-60s35 20 40 60c-7-18-20-28-40-28s-33 10-40 28z" fill="#D5CFC6" />
        <rect x="154" y="120" width="24" height="16" rx="6" fill="none" stroke="#3A342C" strokeWidth="2.6" />
        <rect x="188" y="120" width="24" height="16" rx="6" fill="none" stroke="#3A342C" strokeWidth="2.6" />
        <path d="M178 128h10" stroke="#3A342C" strokeWidth="2.6" />
        <circle cx="166" cy="128" r="3" fill="#2A211C" />
        <circle cx="200" cy="128" r="3" fill="#2A211C" />
        <path d="M172 150c8 6 16 6 24 0" fill="none" stroke="#8A5640" strokeWidth="2.6" strokeLinecap="round" />
      </g>
    </g>
  );
}
