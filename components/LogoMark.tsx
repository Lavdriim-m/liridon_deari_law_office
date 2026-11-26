import Image from "next/image";

type Props = {
  size?: number;
  className?: string;
  priority?: boolean;
  alt?: string;
};

export function LogoMark({
  size = 72,
  className,
  priority = false,
  alt = "Avokat Liridon Deari",
}: Props) {
  return (
    <span
      className={className}
      style={{
        display: "inline-flex",
        width: size,
        height: size,
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Image
        src="/images/logo.jpg"
        alt={alt}
        width={size * 2}
        height={size * 2}
        priority={priority}
        style={{
          width: size,
          height: size,
          objectFit: "contain",
          mixBlendMode: "multiply",
        }}
      />
    </span>
  );
}
