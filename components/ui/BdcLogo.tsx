import Image from "next/image";

interface BdcLogoProps {
  variant?: "light" | "dark";
  className?: string;
}

export function BdcLogo({ variant = "light", className = "" }: BdcLogoProps) {
  const wrapperStyles =
    variant === "dark"
      ? "inline-flex items-center justify-center rounded-xl bg-white px-2 py-1.5 shadow-sm ring-1 ring-gold-500/40"
      : "inline-flex items-center justify-center rounded-lg bg-white p-0.5 ring-1 ring-navy-900/10";

  const imageStyles =
    variant === "dark"
      ? "h-10 w-auto object-contain"
      : "h-9 w-auto object-contain sm:h-10";

  return (
    <span className={`${wrapperStyles} ${className}`.trim()}>
      <Image
        src="/images/bdc-logo.png"
        alt="Bulah Diaspora Care Ltd. (BDC) logo"
        width={1264}
        height={848}
        priority
        className={imageStyles}
      />
    </span>
  );
}
