import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function LearnMore({
  href,
  label,
}: {
  href: string;
  label: string;
}) {
  return (
    <div className="mt-10 flex justify-center">
      <Link
        href={href}
        className="group inline-flex items-center gap-2 rounded-full border border-line bg-surface px-6 py-3 text-[15px] font-semibold text-ios-blue ios-shadow transition-transform duration-200 hover:scale-[1.02]"
      >
        {label}
        <ArrowRight
          size={17}
          className="transition-transform duration-200 group-hover:translate-x-0.5"
        />
      </Link>
    </div>
  );
}
