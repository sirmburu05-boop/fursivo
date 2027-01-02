import Link from "next/link";

export function BrandMark({ size = 42 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 120 120" fill="none" aria-hidden="true">
      <path d="M60 7C85 7 105 26 105 51C105 77 85 97 60 97C34 97 14 77 14 51C14 26 34 7 60 7Z" stroke="#168043" strokeWidth="8" strokeLinecap="round" transform="rotate(-8 60 60)" />
      <path d="M8 52C24 30 48 31 68 40C89 49 105 48 113 36C107 62 83 73 59 66C34 59 16 62 8 78C2 67 3 59 8 52Z" stroke="#D7B52C" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
export function Brand({ inverse = false }: { inverse?: boolean }) {
  return (
    <Link href="/" className={inverse ? "brand brand-inverse" : "brand"} aria-label="FURSIVO home">
      <BrandMark />
      <span className={inverse ? "brand-aside-word" : "brand-word"}>FURSIVO<span>.</span></span>
    </Link>
  );
}
