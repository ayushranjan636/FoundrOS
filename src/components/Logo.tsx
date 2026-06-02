import Image from "next/image";
import Link from "next/link";
import sqLogo from "@/foundros-sq-logo.png";
import nameLogo from "@/foundros-nlogo.png";

type LogoProps = {
  variant?: "navbar" | "footer";
  className?: string;
};

export default function Logo({ variant = "navbar", className = "" }: LogoProps) {
  const isFooter = variant === "footer";

  return (
    <Link href="/" className={`group flex items-center gap-2.5 ${className}`}>
      <Image
        src={sqLogo}
        alt=""
        width={isFooter ? 44 : 36}
        height={isFooter ? 44 : 36}
        className={`shrink-0 rounded-xl object-contain dark:brightness-0 dark:invert ${
          isFooter ? "h-11 w-11" : "h-9 w-9"
        }`}
        priority
        aria-hidden
      />
      <Image
        src={nameLogo}
        alt="FoundrOS"
        width={isFooter ? 200 : 160}
        height={isFooter ? 56 : 40}
        className={`h-auto w-auto object-contain object-left dark:brightness-0 dark:invert ${
          isFooter
            ? "max-h-[3.25rem] min-w-[7.5rem]"
            : "hidden max-h-9 min-w-[6.5rem] sm:block"
        }`}
        priority
      />
    </Link>
  );
}
