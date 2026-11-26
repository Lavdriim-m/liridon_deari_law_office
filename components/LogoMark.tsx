import Image from "next/image";

type Props = {
  size?: number;
  plated?: boolean;
  className?: string;
};

export function LogoMark({ size = 64, plated = true, className = "" }: Props) {
  if (!plated) {
    return (
      <Image
        src="/images/logo.jpg"
        alt="Liridon Deari — heraldic LD shield"
        width={size}
        height={size}
        className={className}
        priority={size > 120}
      />
    );
  }
  const pad = Math.max(4, Math.round(size * 0.08));
  return (
    <div
      className={`relative inline-flex items-center justify-center bg-bone-100 ${className}`}
      style={{ width: size, height: size, padding: pad }}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-[3px] border border-gold-300/55"
      />
      <Image
        src="/images/logo.jpg"
        alt="Liridon Deari — heraldic LD shield"
        width={size - pad * 2}
        height={size - pad * 2}
        className="h-full w-full object-contain"
        priority={size >= 100}
      />
    </div>
  );
}
