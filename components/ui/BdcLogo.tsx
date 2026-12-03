import Image from "next/image";

interface BdcLogoProps {
  variant?: "light" | "dark";
  className?: string;
}

export function BdcLogo({ variant = "light", className = "" }: BdcLogoProps) {
  const imageStyles =
    variant === "dark"
      ? "h-12 w-auto object-contain drop-shadow-[0_0_8px_rgba(255,255,255,0.35)]"
      : "h-10 w-auto object-contain sm:h-11";

  return (
    <span className={`inline-flex items-center justify-center ${className}`.trim()}>
      <Image
        src="/images/bdc-logo.png"
        alt="Bulah Diaspora Care Ltd. (BDC) logo"
        width={1002}
        height={828}
        priority
        className={imageStyles}
      />
    </span>
  );
}
