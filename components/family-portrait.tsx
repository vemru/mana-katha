/** Family portraits rendered from optimized local WebP photos in public/. */

export type PortraitId = "amma" | "thatha" | "nani-nana";

const PORTRAIT_META: Record<PortraitId, { src: string; alt: string; position: string }> = {
  amma: {
    src: "/elder-1.webp",
    alt: "Amma smiling on the veranda",
    position: "object-[58%_22%]",
  },
  thatha: {
    src: "/elder-2.webp",
    alt: "Thatha smiling under mango trees",
    position: "object-[32%_24%]",
  },
  "nani-nana": {
    src: "/elder-3.webp",
    alt: "Nani and Nana smiling together on the porch",
    position: "object-[50%_28%]",
  },
};

interface FamilyPortraitProps {
  portrait: PortraitId;
  wash: string;
  large?: boolean;
  pulse?: boolean;
}

export function FamilyPortrait({ portrait, wash, large, pulse }: FamilyPortraitProps) {
  const { src, alt, position } = PORTRAIT_META[portrait];
  return (
    <span
      className={`relative block w-full shrink-0 overflow-hidden ${
        large ? "h-56 sm:h-72" : "h-60 sm:h-64"
      }`}
      style={{ background: wash }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={alt}
        className={`h-full w-full object-cover ${position}`}
        decoding="async"
      />
      {pulse ? (
        <span
          aria-hidden="true"
          className="record-pulse pointer-events-none absolute inset-3 rounded-[1.25rem] border-[3px] border-stop/70"
        />
      ) : null}
    </span>
  );
}
